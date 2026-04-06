import { useState } from 'react';
import { QuestionResponse } from './types';
import { predictStressLevel, StressPrediction } from './utils/stressPredictor';
import { supabase } from './lib/supabase';
import StressQuestionnaire from './components/StressQuestionnaire';
import ResultsDashboard from './components/ResultsDashboard';
import CopingStrategies from './components/CopingStrategies';
import ProfessionalResources from './components/ProfessionalResources';
import { Brain, RotateCcw } from 'lucide-react';

type AppState = 'welcome' | 'mood' | 'questionnaire' | 'results';

const moodEmojis = ['😞', '😔', '😐', '🙂', '😄'];
const moodLabels = ['Very Bad', 'Bad', 'Okay', 'Good', 'Great'];
const moodColors = ['text-red-500', 'text-orange-500', 'text-yellow-500', 'text-green-500', 'text-emerald-500'];
const sliderColors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#10b981'];

function App() {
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

        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-blue-600 p-3 rounded-2xl">
              <Brain className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Stress Detection System
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            AI-powered early stress detection with personalized coping strategies and professional support recommendations
          </p>
        </header>

        {appState === 'welcome' && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-cyan-50 via-white to-blue-50 rounded-3xl shadow-2xl p-8 md:p-12 transform transition-transform hover:scale-[1.02]">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Your Stress Assessment</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                This confidential assessment uses machine learning to analyze your responses and predict your current stress levels. Based on your results, you'll receive:
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="bg-cyan-100 text-cyan-700 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">✓</span>
                  <span className="text-gray-700">Detailed analysis of your physical, emotional, and cognitive stress levels</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-cyan-100 text-cyan-700 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">✓</span>
                  <span className="text-gray-700">Personalized coping strategies based on your stress level</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-cyan-100 text-cyan-700 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">✓</span>
                  <span className="text-gray-700">Professional resources and support options if needed</span>
                </li>
              </ul>
              <div className="bg-cyan-50 border-l-4 border-cyan-300 p-4 mb-8 rounded-lg">
                <p className="text-sm text-cyan-900">
                  <strong>Note:</strong> This assessment takes about 3-5 minutes to complete. Your responses are confidential.
                </p>
              </div>
              <button
                onClick={handleStartAssessment}
                className="w-full bg-cyan-600 text-white py-4 rounded-2xl font-semibold text-lg hover:bg-cyan-700 transition-all shadow-lg hover:shadow-xl"
              >
                Start Assessment
              </button>
            </div>
          </div>
        )}

        {appState === 'mood' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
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
                <div className="flex justify-between mt-3">
                  {moodLabels.map((label, i) => (
                    <span key={i} className="text-xs text-gray-400">{label}</span>
                  ))}
                </div>
              </div>

              <button
                onClick={handleMoodNext}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
              >
                Continue to Assessment →
              </button>
            </div>
          </div>
        )}

        {appState === 'questionnaire' && (
          <div className="py-8">
            {saving ? (
              <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-12 text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Analyzing your responses...</h3>
                <p className="text-gray-600">Our AI is processing your stress levels</p>
              </div>
            ) : (
              <StressQuestionnaire onComplete={handleQuestionnaireComplete} />
            )}
          </div>
        )}

        {appState === 'results' && prediction && (
          <div className="space-y-8 py-8">
            <ResultsDashboard prediction={prediction} moodScore={moodScore} />
            <CopingStrategies stressLevel={prediction.stressLevel} />
            <ProfessionalResources stressLevel={prediction.stressLevel} />
            <div className="max-w-4xl mx-auto text-center">
              <button
                onClick={handleRestart}
                className="inline-flex items-center px-8 py-4 bg-gray-600 text-white rounded-xl font-semibold hover:bg-gray-700 transition-all shadow-lg"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Take Another Assessment
              </button>
            </div>
          </div>
        )}

        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p className="mb-2">This tool is for informational purposes only and is not a substitute for professional medical advice.</p>
          <p>If you are experiencing a mental health crisis, please contact emergency services or a crisis hotline immediately.</p>
        </footer>

      </div>
    </div>
  );
}

export default App;