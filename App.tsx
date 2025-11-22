import React from 'react';
import { Hero } from './components/Hero';
import { IdeaGenerator } from './components/IdeaGenerator';
import { ValueProps } from './components/ValueProps';
import { ContactForm } from './components/ContactForm';

function App() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-accent-500/30">
      <nav className="absolute top-0 w-full z-50 p-6">
        <div className="container mx-auto flex justify-between items-center">
           <div className="text-2xl font-bold tracking-tighter text-white">
             nested<span className="text-nested-400">learning</span>.pl
           </div>
           <button 
             onClick={scrollToContact}
             className="hidden sm:block px-5 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full text-sm font-medium backdrop-blur-md transition-colors"
            >
             Kontakt
           </button>
        </div>
      </nav>

      <main>
        <Hero onScrollToContact={scrollToContact} />
        <ValueProps />
        <IdeaGenerator />
        <ContactForm />
      </main>

      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} nestedlearning.pl. Wszelkie prawa zastrzeżone.
          </p>
          <p className="text-slate-600 text-xs mt-2">
            Strona wygenerowana przy użyciu React & Tailwind. Powered by Gemini 2.5 Flash.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;