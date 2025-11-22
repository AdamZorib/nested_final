import React, { useState } from 'react';
import { BrainCircuit, Lightbulb, Loader2, TrendingUp } from 'lucide-react';
import { generateBusinessIdeas } from '../services/gemini';
import { BusinessIdea, SubmissionStatus } from '../types';

export const IdeaGenerator: React.FC = () => {
  const [ideas, setIdeas] = useState<BusinessIdea[]>([]);
  const [status, setStatus] = useState<SubmissionStatus>(SubmissionStatus.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setStatus(SubmissionStatus.LOADING);
    setError(null);
    try {
      const generatedIdeas = await generateBusinessIdeas();
      setIdeas(generatedIdeas);
      setStatus(SubmissionStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("Nie udało się wygenerować pomysłów. Spróbuj ponownie później.");
      setStatus(SubmissionStatus.ERROR);
    }
  };

  return (
    <section id="potential" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-accent-500/10 rounded-xl mb-4">
            <BrainCircuit className="w-8 h-8 text-accent-400" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Odkryj potencjał AI
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Nie wiesz jak wykorzystać tę domenę? Użyliśmy modelu Gemini 2.5 Flash, aby przeanalizować rynek i zaproponować 3 unikalne modele biznesowe dla <strong>nestedlearning.pl</strong>.
          </p>
          
          {status === SubmissionStatus.IDLE && (
            <button
              onClick={handleGenerate}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white transition-all duration-200 bg-slate-800 border border-slate-700 rounded-full hover:bg-slate-700 hover:border-slate-600 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-500 focus:ring-offset-slate-900"
            >
              <span className="mr-2">Generuj Pomysły Biznesowe</span>
              <SparklesIcon className="w-5 h-5 text-yellow-400 group-hover:animate-pulse" />
            </button>
          )}

          {status === SubmissionStatus.LOADING && (
            <div className="flex flex-col items-center justify-center space-y-4">
              <Loader2 className="w-10 h-10 text-accent-500 animate-spin" />
              <span className="text-slate-300 animate-pulse">Analizuję trendy rynkowe...</span>
            </div>
          )}
           
           {status === SubmissionStatus.ERROR && (
             <div className="text-red-400 bg-red-900/20 p-4 rounded-lg border border-red-900/50">
               {error}
             </div>
           )}
        </div>

        {status === SubmissionStatus.SUCCESS && (
          <div className="grid md:grid-cols-3 gap-8">
            {ideas.map((idea, index) => (
              <div 
                key={index} 
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:border-accent-500/50 transition-all duration-300 group hover:transform hover:-translate-y-2"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-nested-500 to-accent-600 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-accent-500/25">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-300 transition-colors">
                  {idea.title}
                </h3>
                <p className="text-slate-400 mb-6 text-sm leading-relaxed h-24 overflow-hidden text-ellipsis">
                  {idea.description}
                </p>
                <div className="pt-4 border-t border-slate-700/50">
                  <div className="flex items-center text-xs font-semibold text-nested-400 uppercase tracking-wider mb-2">
                    <TrendingUp className="w-3 h-3 mr-1.5" />
                    Monetyzacja
                  </div>
                  <p className="text-slate-300 text-sm">{idea.monetization}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

// Helper component for the icon inside button
const SparklesIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" fill="currentColor"/>
  </svg>
);