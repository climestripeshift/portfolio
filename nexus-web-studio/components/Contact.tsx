
import React from 'react';
import { Mail, MessageCircle, ExternalLink, ArrowRight, BadgeIndianRupee, Globe } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE, DISPLAY_PHONE, CONTACT_EMAIL } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative bg-black/50">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-8 tracking-tight">
            Build your MVP <br /><span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">for ₹5,000 / $60.</span>
          </h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            High-end web solutions shouldn't be gated by high prices. From initial idea to scalable MVP, our starting point is built for everyone.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <a 
              href={`mailto:${CONTACT_EMAIL}`}
              className="group p-10 rounded-[2.5rem] glass border border-white/5 hover:border-purple-500/30 transition-all flex flex-col items-center justify-center gap-4 text-center"
            >
              <div className="w-16 h-16 rounded-3xl bg-purple-500/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8 text-purple-400" />
              </div>
              <span className="text-sm text-gray-500 uppercase tracking-widest font-bold">Email Us</span>
              <span className="text-xl md:text-2xl font-bold group-hover:text-purple-400 transition-colors">{CONTACT_EMAIL}</span>
              <div className="mt-4 flex items-center gap-2 text-purple-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Send Email <ArrowRight className="w-4 h-4" />
              </div>
            </a>

            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="group p-10 rounded-[2.5rem] glass border border-white/5 hover:border-green-500/30 transition-all flex flex-col items-center justify-center gap-4 text-center"
            >
              <div className="w-16 h-16 rounded-3xl bg-green-500/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-8 h-8 text-green-400" />
              </div>
              <span className="text-sm text-gray-500 uppercase tracking-widest font-bold">WhatsApp</span>
              <span className="text-xl md:text-2xl font-bold group-hover:text-green-400 transition-colors">{DISPLAY_PHONE}</span>
              <div className="mt-4 flex items-center gap-2 text-green-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Chat Now <ExternalLink className="w-4 h-4" />
              </div>
            </a>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-gradient-to-r from-purple-500/5 to-pink-500/5 border border-white/10 flex flex-col md:flex-row items-center justify-center gap-8 shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/15 flex items-center justify-center">
                <BadgeIndianRupee className="w-6 h-6 text-purple-400" />
              </div>
              <div className="text-left">
                <h4 className="text-xl font-bold">₹5,000 / $60</h4>
                <p className="text-gray-400 text-[10px] tracking-[0.2em] uppercase font-black">Starting Price</p>
              </div>
            </div>
            <div className="hidden md:block w-[1px] h-12 bg-white/10"></div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-pink-500/15 flex items-center justify-center">
                <Globe className="w-6 h-6 text-pink-400" />
              </div>
              <div className="text-left">
                <h4 className="text-xl font-bold">Global Ready</h4>
                <p className="text-gray-400 text-[10px] tracking-[0.2em] uppercase font-black">Payments in INR/USD</p>
              </div>
            </div>
            <div className="hidden md:block w-[1px] h-12 bg-white/10"></div>
            <p className="text-gray-400 text-sm max-w-sm text-left">Professional landing pages and MVPs delivered at the speed of light.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
