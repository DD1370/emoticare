/*
  # Stress Detection System Schema

  ## Overview
  Creates the database structure for an AI-based stress detection system that analyzes user inputs,
  predicts stress levels, and provides personalized coping strategies.

  ## New Tables

  ### 1. stress_assessments
  Stores individual stress assessment responses and calculated stress levels.
  - `id` (uuid, primary key) - Unique identifier for each assessment
  - `user_id` (uuid, nullable) - Links to auth.users for logged-in users, null for anonymous
  - `responses` (jsonb) - Stores all questionnaire responses
  - `stress_level` (text) - Calculated stress level: 'low', 'moderate', 'high', 'severe'
  - `stress_score` (integer) - Numerical stress score (0-100)
  - `created_at` (timestamptz) - When the assessment was completed

  ### 2. coping_strategies
  Contains a library of coping strategies matched to different stress levels.
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Strategy name
  - `description` (text) - Detailed description
  - `category` (text) - Type: 'breathing', 'mindfulness', 'physical', 'social', 'professional'
  - `stress_levels` (text array) - Applicable stress levels
  - `priority` (integer) - Display priority (lower = higher priority)

  ### 3. professional_resources
  Lists professional mental health resources and helplines.
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Resource name
  - `type` (text) - Type: 'hotline', 'therapy', 'crisis', 'online'
  - `contact` (text) - Phone number or URL
  - `description` (text) - Details about the resource
  - `available_247` (boolean) - Whether available 24/7

  ## Security
  - Enable RLS on all tables
  - Allow anonymous read access to coping_strategies and professional_resources
  - Allow anyone to insert stress_assessments
  - Users can only view their own assessment history

  ## Initial Data
  Populates tables with helpful coping strategies and professional resources.
*/

-- Create stress_assessments table
CREATE TABLE IF NOT EXISTS stress_assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  responses jsonb NOT NULL,
  stress_level text NOT NULL CHECK (stress_level IN ('low', 'moderate', 'high', 'severe')),
  stress_score integer NOT NULL CHECK (stress_score >= 0 AND stress_score <= 100),
  created_at timestamptz DEFAULT now()
);

-- Create coping_strategies table
CREATE TABLE IF NOT EXISTS coping_strategies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL CHECK (category IN ('breathing', 'mindfulness', 'physical', 'social', 'professional')),
  stress_levels text[] NOT NULL,
  priority integer DEFAULT 0
);

-- Create professional_resources table
CREATE TABLE IF NOT EXISTS professional_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL CHECK (type IN ('hotline', 'therapy', 'crisis', 'online')),
  contact text NOT NULL,
  description text NOT NULL,
  available_247 boolean DEFAULT false
);

-- Enable RLS
ALTER TABLE stress_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE coping_strategies ENABLE ROW LEVEL SECURITY;
ALTER TABLE professional_resources ENABLE ROW LEVEL SECURITY;

-- RLS Policies for stress_assessments
CREATE POLICY "Anyone can insert stress assessments"
  ON stress_assessments FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can view their own assessments"
  ON stress_assessments FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Anonymous users cannot view assessments"
  ON stress_assessments FOR SELECT
  TO anon
  USING (false);

-- RLS Policies for coping_strategies
CREATE POLICY "Anyone can view coping strategies"
  ON coping_strategies FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for professional_resources
CREATE POLICY "Anyone can view professional resources"
  ON professional_resources FOR SELECT
  TO anon, authenticated
  USING (true);

-- Insert coping strategies
INSERT INTO coping_strategies (title, description, category, stress_levels, priority) VALUES
('Deep Breathing Exercise', 'Practice the 4-7-8 breathing technique: Inhale for 4 counts, hold for 7, exhale for 8. Repeat 4 times to activate your relaxation response.', 'breathing', ARRAY['low', 'moderate', 'high'], 1),
('Progressive Muscle Relaxation', 'Tense and release each muscle group from your toes to your head. Hold tension for 5 seconds, then release for 10 seconds.', 'physical', ARRAY['moderate', 'high'], 2),
('5-Minute Mindfulness Meditation', 'Find a quiet space, focus on your breath, and gently bring your attention back when your mind wanders. Even 5 minutes can help.', 'mindfulness', ARRAY['low', 'moderate'], 3),
('Take a Short Walk', 'A 10-15 minute walk, especially in nature, can reduce stress hormones and improve your mood significantly.', 'physical', ARRAY['low', 'moderate', 'high'], 2),
('Reach Out to Someone', 'Call or message a trusted friend or family member. Social connection is one of the most effective stress buffers.', 'social', ARRAY['moderate', 'high', 'severe'], 4),
('Journaling', 'Write down your thoughts and feelings for 10 minutes. This can help process emotions and gain perspective.', 'mindfulness', ARRAY['low', 'moderate', 'high'], 5),
('Listen to Calming Music', 'Put on relaxing music or nature sounds. Music can lower blood pressure, heart rate, and anxiety.', 'mindfulness', ARRAY['low', 'moderate'], 6),
('Exercise or Stretch', 'Do 20-30 minutes of exercise or gentle stretching. Physical activity releases endorphins and reduces stress hormones.', 'physical', ARRAY['moderate', 'high'], 3),
('Practice Gratitude', 'List 3 things you''re grateful for today. Gratitude shifts focus from stressors to positive aspects of life.', 'mindfulness', ARRAY['low', 'moderate'], 7),
('Limit Caffeine and Screen Time', 'Reduce stimulants and take breaks from screens, especially before bed. This helps your nervous system calm down.', 'physical', ARRAY['moderate', 'high'], 8),
('Seek Professional Support', 'Consider speaking with a mental health professional. Therapy provides tools and support for managing stress effectively.', 'professional', ARRAY['high', 'severe'], 1);

-- Insert professional resources
INSERT INTO professional_resources (name, type, contact, description, available_247) VALUES
('National Suicide Prevention Lifeline', 'crisis', '988', 'Free and confidential support for people in distress, prevention and crisis resources for you or your loved ones.', true),
('Crisis Text Line', 'crisis', 'Text HOME to 741741', 'Free, 24/7 support for those in crisis. Text from anywhere in the USA to reach a trained Crisis Counselor.', true),
('SAMHSA National Helpline', 'hotline', '1-800-662-4357', 'Free, confidential, 24/7 treatment referral and information service for individuals facing mental health disorders.', true),
('BetterHelp', 'online', 'https://www.betterhelp.com', 'Online therapy platform connecting you with licensed therapists via video, phone, or messaging.', false),
('Psychology Today Therapist Finder', 'therapy', 'https://www.psychologytoday.com/us/therapists', 'Find licensed therapists, psychiatrists, and support groups in your area based on your needs and insurance.', false),
('Talkspace', 'online', 'https://www.talkspace.com', 'Online therapy with licensed therapists accessible via text, video, or audio messaging on your schedule.', false),
('NAMI Helpline', 'hotline', '1-800-950-6264', 'National Alliance on Mental Illness helpline provides information, referrals, and support for mental health questions.', false);
