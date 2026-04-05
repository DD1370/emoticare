import { useState, useEffect } from 'react';
import { ProfessionalResource, StressLevel } from '../types';
import { supabase } from '../lib/supabase';
import { Phone, ExternalLink, Clock, AlertCircle } from 'lucide-react';

interface ProfessionalResourcesProps {
  stressLevel: StressLevel;
}

export default function ProfessionalResources({ stressLevel }: ProfessionalResourcesProps) {
  const [resources, setResources] = useState<ProfessionalResource[]>([]);
  const [loading, setLoading] = useState(true);

  const shouldShowCrisis = stressLevel === 'high' || stressLevel === 'severe';

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('professional_resources')
      .select('*')
      .order('available_247', { ascending: false });

    if (error) {
      console.error('Error fetching resources:', error);
    } else {
      setResources(data || []);
    }
    setLoading(false);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'crisis':
        return 'bg-red-100 text-red-700';
      case 'hotline':
        return 'bg-yellow-100 text-yellow-700';
      case 'therapy':
        return 'bg-blue-100 text-blue-700';
      case 'online':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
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

  const crisisResources = resources.filter(r => r.type === 'crisis');
  const otherResources = resources.filter(r => r.type !== 'crisis');

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {shouldShowCrisis && crisisResources.length > 0 && (
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
          <div className="flex items-start mb-4">
            <AlertCircle className="w-6 h-6 text-red-600 mr-3 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold text-red-900 mb-2">
                Immediate Support Available
              </h3>
              <p className="text-red-800 mb-4">
                Your stress levels indicate you may benefit from immediate professional support.
                These crisis resources are available 24/7.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {crisisResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white rounded-xl p-5 border-2 border-red-200"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-semibold text-gray-800">{resource.name}</h4>
                  {resource.available_247 && (
                    <span className="flex items-center text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
                      <Clock className="w-4 h-4 mr-1" />
                      24/7
                    </span>
                  )}
                </div>
                <p className="text-gray-600 mb-3">{resource.description}</p>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-red-600 mr-2" />
                  <a
                    href={resource.contact.startsWith('http') ? resource.contact : `tel:${resource.contact}`}
                    className="text-red-600 font-semibold hover:text-red-700 text-lg"
                  >
                    {resource.contact}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Professional Support Resources</h3>
        <p className="text-gray-600 mb-6">
          Connect with licensed mental health professionals who can provide personalized support.
        </p>

        <div className="space-y-4">
          {otherResources.map((resource) => (
            <div
              key={resource.id}
              className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-all"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-1">{resource.name}</h4>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm capitalize ${getTypeColor(resource.type)}`}>
                    {resource.type}
                  </span>
                </div>
                {resource.available_247 && (
                  <span className="flex items-center text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
                    <Clock className="w-4 h-4 mr-1" />
                    24/7
                  </span>
                )}
              </div>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              <div className="flex items-center">
                {resource.contact.startsWith('http') ? (
                  <>
                    <ExternalLink className="w-5 h-5 text-blue-600 mr-2" />
                    <a
                      href={resource.contact}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 font-semibold hover:text-blue-700"
                    >
                      Visit Website
                    </a>
                  </>
                ) : (
                  <>
                    <Phone className="w-5 h-5 text-blue-600 mr-2" />
                    <a
                      href={`tel:${resource.contact}`}
                      className="text-blue-600 font-semibold hover:text-blue-700"
                    >
                      {resource.contact}
                    </a>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
