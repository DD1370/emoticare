import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface JournalEntry {
  id: string;
  title: string;
  content: string;
  created_at: string;
}

export default function Journal({ userId }: { userId: string }) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEntries();
  }, [userId]);

  const fetchEntries = async () => {
    const { data, error } = await supabase
      .from('journal_entries')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setEntries(data);
    }
  };

  const addEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase
      .from('journal_entries')
      .insert([{ user_id: userId, title, content }]);

    if (!error) {
      setTitle('');
      setContent('');
      fetchEntries(); // Refresh the list
    } else {
      console.error(error);
      alert('Failed to save journal entry.');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* New Entry Form */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">New Journal Entry</h2>
        <form onSubmit={addEntry} className="space-y-4">
          <input
            type="text"
            placeholder="Date and Day"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-blue-500 outline-none"
            required
          />
          <textarea
            placeholder="How are you feeling today? Write it down..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border-2 border-gray-200 p-3 rounded-xl h-40 resize-y focus:border-blue-500 outline-none"
            required
          />
          <button 
            type="submit" 
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all"
          >
            {loading ? 'Saving...' : 'Save Entry'}
          </button>
        </form>
      </div>

      {/* Past Entries */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Journey</h2>
        {entries.length === 0 ? (
          <p className="text-gray-500">No journal entries yet. Start writing to track your progress!</p>
        ) : (
          entries.map(entry => (
            <div key={entry.id} className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-blue-500">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-800">{entry.title}</h3>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  {new Date(entry.created_at).toLocaleDateString()}
                </span>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap mt-3">{entry.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}