import React from 'react';
import { Layers, Globe, Code, CheckCircle2 } from 'lucide-react';

export const ValueProps: React.FC = () => {
  const features = [
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Idealna Semantyka",
      desc: "Słowo 'Nested' (zagnieżdżony) idealnie pasuje do IT, programowania (nested loops) i struktur wiedzy."
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Międzynarodowy Zasięg",
      desc: "Angielska nazwa z końcówką .pl sugeruje nowoczesną, globalną markę działającą na polskim rynku."
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Tech-Friendly",
      desc: "Nazwa naturalnie przyciąga programistów, inżynierów danych i specjalistów AI."
    },
    {
      icon: <CheckCircle2 className="w-6 h-6" />,
      title: "Łatwa do Zapamiętania",
      desc: "Dwa popularne słowa, które tworzą logiczną i spójną całość. Łatwa wymowa i pisownia."
    }
  ];

  return (
    <section className="py-24 bg-[#0b1120]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Dlaczego warto zainwestować w <span className="text-nested-400">nestedlearning.pl</span>?
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Dobra domena to aktywo cyfrowe, które zyskuje na wartości. 
              NestedLearning to marka gotowa do uruchomienia, niosąca ze sobą konotacje 
              zaawansowanej wiedzy, głębokiego zrozumienia i technologicznej innowacji.
            </p>
            <div className="space-y-6">
              {features.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-nested-400 border border-slate-700">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">{item.title}</h4>
                    <p className="text-slate-500 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
             {/* Decorative abstract shape */}
            <div className="absolute inset-0 bg-gradient-to-tr from-nested-600 to-accent-600 rounded-2xl opacity-20 blur-3xl transform rotate-6"></div>
            <div className="relative bg-slate-800/50 border border-slate-700 backdrop-blur-xl rounded-2xl p-8 shadow-2xl">
               <div className="flex items-center justify-between border-b border-slate-700 pb-4 mb-6">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                  </div>
                  <div className="text-xs text-slate-500 font-mono">terminal</div>
               </div>
               <div className="font-mono text-sm space-y-4">
                 <div>
                   <span className="text-green-400">➜</span> <span className="text-blue-400">~</span> <span className="text-slate-300">whois nestedlearning.pl</span>
                 </div>
                 <div className="text-slate-400 pl-4">
                   <p>Domain Name: nestedlearning.pl</p>
                   <p>Status: <span className="text-green-400 font-bold">AVAILABLE_FOR_SALE</span></p>
                   <p>Category: Education, Technology, AI</p>
                   <p>Potential: <span className="text-yellow-400">High</span></p>
                 </div>
                 <div>
                   <span className="text-green-400">➜</span> <span className="text-blue-400">~</span> <span className="text-slate-300 animate-pulse">_</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};