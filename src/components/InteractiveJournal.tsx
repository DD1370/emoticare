import { useState } from 'react';
import { Calendar as CalendarIcon, Save } from 'lucide-react';

const moodEmojis = ['😞', '😔', '😐', '🙂', '😄'];
const sliderColors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#10b981'];

export default function InteractiveJournal() {
  const [moodScore, setMoodScore] = useState(2);
  const [journalText, setJournalText] = useState('');
  
  // Mock data for the calendar history
  const [history, setHistory] = useState<Record<string, number>>({
    '2026-04-07': 3,
    '2026-04-08': 1,
  });

  const handleSave = async () => {
    const today = new Date().toISOString().split('T')[0];
    setHistory(prev => ({ ...prev, [today]: moodScore }));
    setJournalText('');
    alert('Journal entry saved locally!');
  };

  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <CalendarIcon className="w-6 h-6 mr-2 text-blue-600" />
          Interactive Journal
        </h2>

        {/* Mood Slider */}
        <div className="mb-8">
          <label className="block text-gray-700 font-medium mb-4">How are you feeling right now?</label>
          <div className="text-center mb-4 text-5xl transition-all duration-300">
            {moodEmojis[moodScore]}
          </div>
          <input
            type="range"
            min="0"
            max="4"
            step="1"
            value={moodScore}
            onChange={(e) => setMoodScore(Number(e.target.value))}
            className="w-full h-3 rounded-full appearance-none cursor-pointer mb-2"
            style={{
              background: `linear-gradient(to right, ${sliderColors[moodScore]} 0%, ${sliderColors[moodScore]} ${moodScore * 25}%, #e5e7eb ${moodScore * 25}%, #e5e7eb 100%)`,
            }}
          />
        </div>

        {/* Journal Text Area */}
        <div className="mb-6">
          <textarea
            rows={4}
            value={journalText}
            onChange={(e) => setJournalText(e.target.value)}
            placeholder="Write down your thoughts for the day..."
            className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
          />
        </div>
        <button
          onClick={handleSave}
          className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
        >
          <Save className="w-5 h-5 mr-2" /> Save Entry
        </button>
      </div>

      {/* Emoji Calendar View */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Mood History</h3>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {last7Days.map(date => {
            const dayMood = history[date];
            const dateObj = new Date(date);
            return (
              <div key={date} className="flex flex-col items-center p-3 bg-gray-50 rounded-xl min-w-[80px]">
                <span className="text-xs text-gray-500 font-medium mb-2">
                  {dateObj.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' })}
                </span>
                <span className="text-3xl">
                  {dayMood !== undefined ? moodEmojis[dayMood] : '⬜'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}