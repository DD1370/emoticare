import { useState, useEffect } from 'react';
import { CopingStrategy, StressLevel } from '../types';
import { supabase } from '../lib/supabase';
import { Wind, Sparkles, Dumbbell, Users, Stethoscope } from 'lucide-react';

interface CopingStrategiesProps {
  stressLevel: StressLevel;
}

export default function CopingStrategies({ stressLevel }: CopingStrategiesProps) {
  const [strategies, setStrategies] = useState<CopingStrategy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStrategies();
  }, [stressLevel]);

  const fetchStrategies = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('coping_strategies')
      .select('*')
      .contains('stress_levels', [stressLevel])
      .order('priority', { ascending: true });

    if (error) {
      console.error('Error fetching strategies:', error);
    } else {
      setStrategies(data || []);
    }
    setLoading(false);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'breathing':
        return <Wind className="w-6 h-6" />;
      case 'mindfulness':
        return <Sparkles className="w-6 h-6" />;
      case 'physical':
        return <Dumbbell className="w-6 h-6" />;
      case 'social':
        return <Users className="w-6 h-6" />;
      case 'professional':
        return <Stethoscope className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'breathing':
        return 'text-cyan-600 bg-cyan-50';
      case 'mindfulness':
        return 'text-purple-600 bg-purple-50';
      case 'physical':
        return 'text-green-600 bg-green-50';
      case 'social':
        return 'text-blue-600 bg-blue-50';
      case 'professional':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  if (loading) {
    return (
      <div className="w-full max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-gray-200 rounded w-1/3"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Recommended Coping Strategies</h3>
        <p className="text-gray-600 mb-6">
          Try these evidence-based techniques to help manage your stress levels.
        </p>

        <div className="space-y-4">
          {strategies.map((strategy) => (
            <div
              key={strategy.id}
              className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-all"
            >
              <div className="flex items-start">
                <div className={`p-3 rounded-xl mr-4 ${getCategoryColor(strategy.category)}`}>
                  {getCategoryIcon(strategy.category)}
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">
                    {strategy.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">{strategy.description}</p>
                  <div className="mt-3">
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full capitalize">
                      {strategy.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
