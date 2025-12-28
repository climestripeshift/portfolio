
import React from 'react';
import { ArrowRight, Sparkles, Zap, ShieldCheck, MousePointer2, BadgeIndianRupee, Globe } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';

const Hero: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  // Splitting words for individual character animation
  const word1 = "Launch".split("");
  const word2 = "Smarter.".split("");

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-40 pb-20 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-[5%] left-[5%] w-[45rem] h-[45rem] bg-purple-600/10 rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[5%] w-[35rem] h-[35rem] bg-pink-600/5 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Journey Step Above Title */}
        <div className="inline-flex flex-col items-center gap-6 mb-16 reveal-item">
          <div className="inline-flex items-center gap-3 px-7 py-3 rounded-full glass border border-purple-500/20 text-purple-300 text-xs font-black tracking-[0.2em] uppercase shadow-2xl shadow-purple-500/5">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Idea to MVP to Scale</span>
          </div>
          <div className="price-badge group cursor-default">
            <BadgeIndianRupee className="w-4 h-4 text-purple-400 group-hover:rotate-12 transition-transform" />
            <span>Starts from ₹5,000</span>
            <span className="mx-2 opacity-20">|</span>
            <Globe className="w-4 h-4 text-pink-400 group-hover:-rotate-12 transition-transform" />
            <span>USD $60</span>
          </div>
        </div>
        
        {/* Main Heading with Photon Animation */}
        <div className="photon-container relative inline-block mb-16 w-full reveal-item">
          <div className="photon"></div>
          <h1 className="text-7xl sm:text-8xl md:text-[10rem] font-extrabold font-heading tracking-tight leading-[0.8] flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
            <span className="relative flex whitespace-nowrap">
              {word1.map((char, i) => (
                <span key={i} className="photon-char">{char}</span>
              ))}
            </span>
            <span className="relative flex whitespace-nowrap">
              {word2.map((char, i) => (
                <span key={i} className="photon-char photon-char-word2">{char}</span>
              ))}
            </span>
          </h1>
        </div>

        {/* Cost Effective Subtitle */}
        <div className="reveal-item delay-300">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-10">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 glow-text">
              High Velocity. Radical Pricing.
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto mb-16 font-medium leading-relaxed opacity-80">
            We don't build websites. We architect high-performance digital engines that scale. Premium engineering starts at <span className="text-white font-bold border-b-2 border-purple-500/50 pb-1">₹5,000 / $60 USD.</span>
          </p>
        </div>
        
        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 reveal-item delay-500">
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group px-14 py-6 rounded-2xl bg-white text-black font-black text-lg flex items-center gap-4 hover:scale-105 hover:shadow-[0_20px_50px_rgba(255,255,255,0.2)] transition-all duration-500"
          >
            Launch My MVP <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform duration-500" />
          </a>
          <a 
            href="#services" 
            className="px-14 py-6 rounded-2xl glass border border-white/10 font-bold text-lg hover:bg-white/5 transition-all flex items-center gap-3 group"
          >
            Our Stack <MousePointer2 className="w-5 h-5 group-hover:scale-125 transition-transform" />
          </a>
        </div>

        {/* Value Props */}
        <div className="mt-28 flex flex-wrap justify-center gap-16 text-gray-500 font-black tracking-[0.3em] uppercase text-[9px] reveal-item delay-700">
          <div className="flex items-center gap-3 group hover:text-purple-400 transition-all cursor-default">
            <Zap className="w-5 h-5 group-hover:scale-110 transition-transform" />
            24H Delivery
          </div>
          <div className="flex items-center gap-3 group hover:text-pink-400 transition-all cursor-default">
            <ShieldCheck className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Fixed Price Model
          </div>
          <div className="flex items-center gap-3 group hover:text-blue-400 transition-all cursor-default">
            <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
            AI Accelerated
          </div>
        </div>
      </div>

      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-30">
        <span className="text-[10px] uppercase tracking-[0.5em] font-black">Explore</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-purple-500 to-transparent animate-pulse"></div>
      </div>
    </section>
  );
};

export default Hero;
