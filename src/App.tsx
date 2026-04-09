import { useState } from 'react';
import { QuestionResponse } from './types';
import { predictStressLevel, StressPrediction } from './utils/stressPredictor';
import { supabase } from './lib/supabase';
import StressQuestionnaire from './components/StressQuestionnaire';
import ResultsDashboard from './components/ResultsDashboard';
import CopingStrategies from './components/CopingStrategies';
import ProfessionalResources from './components/ProfessionalResources';
import { Brain, RotateCcw, MessageSquare, BookHeart, Activity } from 'lucide-react';

import InteractiveJournal from './components/InteractiveJournal';
import HealthAssistant from './components/HealthAssistant';

type AppState = 'welcome' | 'mood' | 'questionnaire' | 'results';
type AppTab = 'assessment' | 'journal' | 'assistant';

const moodEmojis = ['😞', '😔', '😐', '🙂', '😄'];
const moodLabels = ['Very Bad', 'Bad', 'Okay', 'Good', 'Great'];
const moodColors = ['text-red-500', 'text-orange-500', 'text-yellow-500', 'text-green-500', 'text-emerald-500'];
const sliderColors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#10b981'];

function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('assessment');
  const [appState, setAppState] = useState<AppState>('welcome');
  const [prediction, setPrediction] = useState<StressPrediction | null>(null);
  const [saving, setSaving] = useState(false);
  const [moodScore, setMoodScore] = useState(2);

  const handleStartAssessment = () => setAppState('mood');
  const handleMoodNext = () => setAppState('questionnaire');

  const handleQuestionnaireComplete = async (responses: QuestionResponse[]) => {
    setSaving(true);
    const stressPrediction = predictStressLevel(responses, moodScore);
    setPrediction(stressPrediction);

    const { error } = await supabase.from('stress_assessments').insert({
      responses,
      stress_level: stressPrediction.stressLevel,
      stress_score: stressPrediction.stressScore,
      mood_score: moodScore,
    });

    if (error) console.error('Error saving assessment:', error);

    setSaving(false);
    setAppState('results');
  };

  const handleRestart = () => {
    setAppState('welcome');
    setPrediction(null);
    setMoodScore(2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="container mx-auto px-4 py-8">

        <header className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-blue-600 p-3 rounded-2xl shadow-md">
              <Brain className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Emoticare
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            AI-powered mental health tracking, support, and professional resources
          </p>
        </header>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveTab('assessment')}
            className={`flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
              activeTab === 'assessment' 
                ? 'bg-blue-600 text-white shadow-lg transform scale-105' 
                : 'bg-white text-gray-600 hover:bg-blue-50 shadow'
            }`}
          >
            <Activity className="w-5 h-5 mr-2" />
            Stress Assessment
          </button>
          
          <button
            onClick={() => setActiveTab('journal')}
            className={`flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
              activeTab === 'journal' 
                ? 'bg-blue-600 text-white shadow-lg transform scale-105' 
                : 'bg-white text-gray-600 hover:bg-blue-50 shadow'
            }`}
          >
            <BookHeart className="w-5 h-5 mr-2" />
            Daily Journal
          </button>

          <button
            onClick={() => setActiveTab('assistant')}
            className={`flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
              activeTab === 'assistant' 
                ? 'bg-blue-600 text-white shadow-lg transform scale-105' 
                : 'bg-white text-gray-600 hover:bg-blue-50 shadow'
            }`}
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            AI Assistant
          </button>
        </div>

        {activeTab === 'assessment' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {appState === 'welcome' && (
              <div className="max-w-3xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Your Stress Assessment</h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    This confidential assessment uses machine learning to analyze your responses and predict your current stress levels.
                  </p>
                  <button
                    onClick={handleStartAssessment}
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30"
                  >
                    Start Assessment
                  </button>
                </div>
              </div>
            )}

            {appState === 'mood' && (
              <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">How are you feeling today?</h2>
                  <p className="text-gray-500 mb-10">Drag the slider to match your current mood before we begin.</p>
                  <div className="text-center mb-8">
                    <div className="text-8xl mb-4 transition-all duration-300">
                      {moodEmojis[moodScore]}
                    </div>
                    <div className={`text-2xl font-bold transition-all duration-300 ${moodColors[moodScore]}`}>
                      {moodLabels[moodScore]}
                    </div>
                  </div>
                  <div className="px-4 mb-10">
                    <input
                      type="range"
                      min="0"
                      max="4"
                      step="1"
                      value={moodScore}
                      onChange={(e) => setMoodScore(Number(e.target.value))}
                      className="w-full h-3 rounded-full appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, ${sliderColors[moodScore]} 0%, ${sliderColors[moodScore]} ${moodScore * 25}%, #e5e7eb ${moodScore * 25}%, #e5e7eb 100%)`,
                      }}
                    />
                  </div>
                  <button
                    onClick={handleMoodNext}
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30"
                  >
                    Continue to Assessment →
                  </button>
                </div>
              </div>
            )}

            {appState === 'questionnaire' && (
              <div className="py-4">
                {saving ? (
                  <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Analyzing your responses...</h3>
                  </div>
                ) : (
                  <StressQuestionnaire onComplete={handleQuestionnaireComplete} />
                )}
              </div>
            )}

            {appState === 'results' && prediction && (
              <div className="space-y-8 py-4">
                <ResultsDashboard prediction={prediction} moodScore={moodScore} />
                <CopingStrategies stressLevel={prediction.stressLevel} />
                <ProfessionalResources stressLevel={prediction.stressLevel} />
                <div className="max-w-4xl mx-auto text-center mt-8">
                  <button
                    onClick={handleRestart}
                    className="inline-flex items-center px-8 py-4 bg-gray-800 text-white rounded-xl font-semibold hover:bg-gray-900 transition-all shadow-lg hover:shadow-xl"
                  >
                    <RotateCcw className="w-5 h-5 mr-2" />
                    Take Another Assessment
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'journal' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <InteractiveJournal />
          </div>
        )}

        {activeTab === 'assistant' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <HealthAssistant />
          </div>
        )}

      </div>
    </div>
  );
}

export default App;