import React, { useState } from 'react';
import { Send, CheckCircle, Mail, Copy, ArrowRight } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [formState, setFormState] = useState({
    email: '',
    offer: '',
    message: ''
  });
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Oferta kupna domeny nestedlearning.pl - ${formState.offer} PLN`);
    const body = encodeURIComponent(`Email nadawcy: ${formState.email}\nProponowana cena: ${formState.offer} PLN\n\nWiadomość:\n${formState.message}`);
    window.location.href = `mailto:tzc38w@gmail.com?subject=${subject}&body=${body}`;
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('tzc38w@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-nested-900/50 border border-nested-700/50 rounded-full px-4 py-1.5 mb-6 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-sm font-medium text-nested-200 tracking-wide">Przyjmujemy oferty</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Zainteresowany kupnem?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            To unikalna okazja na przejęcie domeny <span className="text-nested-400 font-semibold">nestedlearning.pl</span>. 
            Skontaktuj się z nami bezpośrednio lub wyślij wstępną ofertę.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Direct Contact Info Card */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-900/50 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-nested-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div>
              <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 border border-slate-700 shadow-lg">
                <Mail className="w-7 h-7 text-nested-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Kontakt Bezpośredni</h3>
              <p className="text-slate-400 mb-8">
                Masz pytania? Chcesz ponegocjować? Wyślij do nas wiadomość bezpośrednio na adres email.
              </p>
            </div>

            <div className="bg-slate-950/50 rounded-xl p-1 border border-slate-800/50">
              <button 
                onClick={copyEmail}
                className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg p-4 flex items-center justify-between group/btn transition-all duration-200"
              >
                <div className="flex flex-col items-start">
                  <span className="text-xs text-slate-500 uppercase tracking-wider mb-1">Napisz do nas</span>
                  <span className="text-white font-mono text-lg tracking-tight">tzc38w@gmail.com</span>
                </div>
                <div className="bg-slate-700 p-2 rounded-md group-hover/btn:bg-slate-600 transition-colors">
                   {copied ? <CheckCircle className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5 text-slate-300" />}
                </div>
              </button>
              {copied && <p className="text-center text-green-500 text-xs mt-2 font-medium animate-fade-in">Adres skopiowany do schowka!</p>}
            </div>
          </div>

          {/* Action Form */}
          <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl backdrop-blur-md relative">
             {/* Glow effect */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent-600/20 rounded-full blur-[80px] pointer-events-none"></div>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-300">Twój Email</label>
                  <input
                    required
                    type="email"
                    name="email"
                    id="email"
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-slate-950/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-nested-500 focus:border-transparent outline-none text-white placeholder-slate-600 transition-all"
                    placeholder="adres@email.pl"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="offer" className="text-sm font-medium text-slate-300">Twoja Oferta (PLN)</label>
                  <div className="relative">
                    <input
                      required
                      type="number"
                      name="offer"
                      id="offer"
                      value={formState.offer}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 bg-slate-950/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-nested-500 focus:border-transparent outline-none text-white placeholder-slate-600 transition-all pl-4"
                      placeholder="5000"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium text-sm">PLN</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-300">Wiadomość (Opcjonalne)</label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-slate-950/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-nested-500 focus:border-transparent outline-none text-white placeholder-slate-600 transition-all resize-none"
                  placeholder="Chciałbym zapytać o..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-nested-600 to-accent-600 hover:from-nested-500 hover:to-accent-500 text-white font-bold rounded-xl shadow-lg shadow-nested-500/20 transition-all duration-300 transform hover:scale-[1.01] flex items-center justify-center gap-3 group"
              >
                <span>Wyślij Ofertę</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="text-center">
                <p className="text-xs text-slate-500">
                  Kliknięcie otworzy Twój program pocztowy z gotową treścią wiadomości skierowaną na adres tzc38w@gmail.com
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};