import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onScrollToContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToContact }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 w-full h-full bg-[#0f172a]">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-nested-600/20 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-accent-600/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[40%] left-[40%] w-64 h-64 bg-white/5 rounded-full blur-[80px]"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-md animate-float">
          <Sparkles className="w-4 h-4 text-nested-300" />
          <span className="text-sm font-medium text-nested-100 tracking-wide uppercase">Domena Premium na Sprzedaż</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-6">
          nested<span className="text-transparent bg-clip-text bg-gradient-to-r from-nested-400 to-accent-500">learning</span>.pl
        </h1>

        <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed">
          Idealny adres dla platformy edukacyjnej, startupu EdTech lub innowacyjnego projektu szkoleniowego.
          Zbuduj swoją markę na solidnych fundamentach.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onScrollToContact}
            className="w-full sm:w-auto px-8 py-4 bg-nested-600 hover:bg-nested-500 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-nested-500/25 flex items-center justify-center gap-2"
          >
            Złóż ofertę kupna
            <ArrowRight className="w-5 h-5" />
          </button>
          <a 
            href="#potential"
            className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-lg backdrop-blur-sm transition-colors duration-300 flex items-center justify-center"
          >
            Zobacz potencjał
          </a>
        </div>
      </div>
      
      {/* Abstract Geometric Decoration */}
      <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-nested-500 to-transparent opacity-50"></div>
    </div>
  );
};