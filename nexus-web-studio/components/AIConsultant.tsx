
import React, { useState } from 'react';
import { Bot, Send, CheckCircle, Loader2 } from 'lucide-react';
import { generateProjectPlan } from '../services/geminiService';
import { AIPlanResult } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

const AIConsultant: React.FC = () => {
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIPlanResult | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea) return;
    setLoading(true);
    try {
      const plan = await generateProjectPlan(idea);
      setResult(plan);
    } catch (err) {
      alert("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-consult" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px]"></div>
      
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto rounded-3xl glass border border-white/5 p-8 md:p-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center">
              <Bot className="w-7 h-7 text-purple-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">AI Project Consultant</h2>
              <p className="text-sm text-gray-400">Describe your idea, and our AI will plan it instantly.</p>
            </div>
          </div>

          <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-4 mb-12">
            <input 
              type="text" 
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g., A subscription coffee box e-commerce site..."
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button 
              disabled={loading}
              className="px-8 py-4 bg-purple-600 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-purple-500 transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              Generate Plan
            </button>
          </form>

          {result && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    Structure: {result.title}
                  </h3>
                  <div className="space-y-2">
                    {result.pages.map((page, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                        <span className="w-1 h-1 bg-purple-400 rounded-full"></span>
                        {page}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">Key Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.features.map((feat, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-purple-300">
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div>
                    <span className="text-xs uppercase text-purple-400 font-bold block mb-1">Recommended Tech Stack</span>
                    <p className="font-medium">{result.techStack}</p>
                  </div>
                  <div>
                    <span className="text-xs uppercase text-purple-400 font-bold block mb-1">Estimated Dev Time</span>
                    <p className="font-medium">{result.estimatedTime}</p>
                  </div>
                </div>
              </div>

              <div className="text-center pt-4">
                <p className="text-sm text-gray-400 mb-4 italic">Ready to make this real?</p>
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=I used the AI tool and want to build: ${result.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-500 text-white font-bold hover:scale-105 transition-transform"
                >
                  Confirm & Chat on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIConsultant;
