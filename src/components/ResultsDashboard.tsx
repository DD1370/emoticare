import { StressPrediction } from '../utils/stressPredictor';
import { Activity, Brain, Heart, AlertCircle } from 'lucide-react';

interface ResultsDashboardProps {
  prediction: StressPrediction;
  moodScore: number;
}

export default function ResultsDashboard({ prediction,moodScore }: ResultsDashboardProps) {
  const { stressScore, stressLevel, severity } = prediction;

  const levelConfig = {
    low: {
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      title: 'Low Stress',
      message: "You're managing stress well. Keep up your healthy habits!",
      icon: '🌟',
    },
    moderate: {
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      title: 'Moderate Stress',
      message: 'Your stress levels are noticeable. Some coping strategies may help.',
      icon: '⚠️',
    },
    high: {
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      title: 'High Stress',
      message: 'Your stress levels are concerning. Consider implementing stress management techniques.',
      icon: '🔴',
    },
    severe: {
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      title: 'Severe Stress',
      message: 'Your stress levels are very high. We strongly recommend seeking professional support.',
      icon: '🚨',
    },
  };

  const config = levelConfig[stressLevel];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className={`rounded-2xl border-2 ${config.borderColor} ${config.bgColor} p-8`}>
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">{config.icon}</div>
          <h2 className={`text-3xl font-bold mb-2 ${config.color}`}>{config.title}</h2>
          <p className="text-gray-700 text-lg">{config.message}</p>
        </div>

        <div className="flex justify-center items-center mb-6">
          <div className="relative w-48 h-48">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                className="text-gray-200"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 88}`}
                strokeDashoffset={`${2 * Math.PI * 88 * (1 - stressScore / 100)}`}
                className={config.color}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className={`text-4xl font-bold ${config.color}`}>{stressScore}</div>
                <div className="text-sm text-gray-600">Stress Score</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center mt-4">
  <p className="text-gray-500 text-sm">Today's Mood</p>
  <p className="text-3xl">{['😞','😔','😐','🙂','😄'][moodScore]}</p>
  <p className="text-sm font-medium text-gray-600">{['Very Bad','Bad','Okay','Good','Great'][moodScore]}</p>
</div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <Activity className="w-6 h-6 mr-2 text-blue-600" />
          Detailed Analysis
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <Heart className="w-5 h-5 mr-2 text-red-500" />
              <span className="font-medium text-gray-700">Physical</span>
            </div>
            <div className="flex items-center">
              <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
                <div
                  className="bg-red-500 h-2 rounded-full"
                  style={{ width: `${severity.physical}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-gray-700">{severity.physical}%</span>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <AlertCircle className="w-5 h-5 mr-2 text-yellow-500" />
              <span className="font-medium text-gray-700">Emotional</span>
            </div>
            <div className="flex items-center">
              <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
                <div
                  className="bg-yellow-500 h-2 rounded-full"
                  style={{ width: `${severity.emotional}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-gray-700">{severity.emotional}%</span>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <Brain className="w-5 h-5 mr-2 text-blue-500" />
              <span className="font-medium text-gray-700">Cognitive</span>
            </div>
            <div className="flex items-center">
              <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${severity.cognitive}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-gray-700">{severity.cognitive}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
