
import React from 'react';
import { SERVICES, JOURNEY_STEPS } from '../constants';
import { ChevronRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="mb-24 reveal-item">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight">The Growth Blueprint</h2>
              <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
                We've decoded the path from sketch to scale. Our three-stage framework is designed to eliminate waste and maximize market speed.
              </p>
            </div>
            <div className="hidden md:block w-32 h-[1px] bg-white/10 mb-4"></div>
          </div>
        </div>

        {/* Journey Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {JOURNEY_STEPS.map((step, index) => (
            <div key={index} className="reveal-item group p-10 rounded-[2.5rem] glass border border-white/5 hover:border-purple-500/30 transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 text-6xl font-black text-white/5 font-heading pointer-events-none group-hover:text-purple-500/10 transition-colors">
                0{index + 1}
              </div>
              <div className="mb-8 w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 font-heading group-hover:text-purple-300 transition-colors">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">{step.description}</p>
              
              <div className="mt-8 flex items-center gap-2 text-purple-400 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Learn Phase <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        <div className="mb-16 flex items-center gap-4 reveal-item">
          <h2 className="text-2xl font-bold font-heading uppercase tracking-widest text-white/50">Core Services</h2>
          <div className="flex-1 h-[1px] bg-white/10"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <div 
              key={index} 
              className="reveal-item p-8 rounded-3xl glass hover:bg-white/[0.04] border border-white/5 hover:border-purple-500/20 transition-all hover:-translate-y-2 group"
            >
              <div className="mb-6 group-hover:rotate-12 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 font-heading">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
