import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Copy, RefreshCw, Heart } from 'lucide-react';

export default function PoemGenerator() {
  const [topic, setTopic] = useState('');
  const [mood, setMood] = useState('romantic');
  const [poem, setPoem] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const moods = [
    { value: 'romantic', label: 'Romantic', emoji: '💕' },
    { value: 'melancholic', label: 'Melancholic', emoji: '🌙' },
    { value: 'joyful', label: 'Joyful', emoji: '☀️' },
    { value: 'mysterious', label: 'Mysterious', emoji: '🌌' },
    { value: 'inspirational', label: 'Inspirational', emoji: '✨' }
  ];

  const generatePoem = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic for your poem');
      return;
    }

    setLoading(true);
    setError('');
    setPoem('');

    try {
      // Initialize Google GenAI with API key from .env
      const ai = new GoogleGenAI({
        apiKey: import.meta.env.VITE_GEMINI_API_KEY
      });
      
      // Create a detailed prompt based on user input
      const prompt = `Write a beautiful ${mood} poem about "${topic}". 
      Make it artistic and meaningful with vivid imagery. 
      Keep it between 8-16 lines. Use elegant language and poetic devices like metaphors, alliteration, or symbolism.`;

      // Generate content
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });
      
      setPoem(response.text);
    } catch (err) {
      setError(err.message || 'Failed to generate poem. Check your API key in .env file.');
    } finally {
      setLoading(false);
    }
  };

  const copyPoem = () => {
    navigator.clipboard.writeText(poem);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setPoem('');
    setTopic('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-purple-50 to-amber-100 p-4 flex items-center justify-center">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles className="w-8 h-8 text-purple-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-amber-600 bg-clip-text text-transparent">
              Poetic Muse
            </h1>
            <Heart className="w-8 h-8 text-pink-500" />
          </div>
          <p className="text-gray-600 text-lg">Let AI weave words into wonder</p>
        </div>

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-purple-100">
          {/* Topic Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What inspires you today?
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., sunset, love, dreams, ocean..."
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none transition-colors text-lg"
              onKeyPress={(e) => e.key === 'Enter' && generatePoem()}
            />
          </div>

          {/* Mood Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Choose a mood
            </label>
            <div className="flex flex-wrap gap-3">
              {moods.map((m) => (
                <button
                  key={m.value}
                  onClick={() => setMood(m.value)}
                  className={`px-4 py-2 rounded-full font-medium transition-all ${
                    mood === m.value
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {m.emoji} {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
              {error}
            </div>
          )}

          {/* Generate Button */}
          <button
            onClick={generatePoem}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-amber-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Crafting your poem...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Poem
              </>
            )}
          </button>

          {/* Poem Display */}
          {poem && (
            <div className="mt-8 relative">
              <div className="absolute -top-3 -left-3 text-6xl text-purple-200 opacity-50">"</div>
              <div className="absolute -bottom-3 -right-3 text-6xl text-purple-200 opacity-50">"</div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200 relative">
                <pre className="font-serif text-lg leading-relaxed text-gray-800 whitespace-pre-wrap">
                  {poem}
                </pre>
                <div className="flex gap-3 mt-6 pt-6 border-t border-purple-200">
                  <button
                    onClick={copyPoem}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                  <button
                    onClick={reset}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    New Poem
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-gray-600">
          <p>Powered by Google Gemini AI • Made with 💜</p>
        </div>
      </div>
    </div>
  )};