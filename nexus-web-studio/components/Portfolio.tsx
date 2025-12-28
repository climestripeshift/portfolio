
import React from 'react';
import { ExternalLink, Layers } from 'lucide-react';
import { PROJECTS } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8 reveal-item">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-pink-500 font-bold text-xs uppercase tracking-[0.4em] mb-4">
              <Layers className="w-4 h-4" /> Work Showcase
            </div>
            <h2 className="text-4xl md:text-6xl font-bold font-heading mb-4 tracking-tight">Recent Shipped.</h2>
            <p className="text-gray-400 text-lg">
              We focus on clean code, modular architecture, and world-class UX. No compromises.
            </p>
          </div>
          <div className="px-6 py-3 rounded-xl border border-white/10 glass text-sm font-bold text-gray-300">
            Total Projects Shipped: 24+
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="reveal-item group relative rounded-[3rem] overflow-hidden glass aspect-[16/10] transition-all duration-700 hover:shadow-2xl hover:shadow-purple-500/10"
            >
              {/* Image Layer */}
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                />
              </div>
              
              {/* Content Overlay */}
              <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end">
                <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-black uppercase tracking-widest border border-purple-500/30 mb-4 inline-block">
                    {project.category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4 font-heading group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm md:text-base mb-8 max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 line-clamp-2">
                    {project.description}
                  </p>
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-white text-black font-extrabold text-sm hover:bg-purple-500 hover:text-white transition-all transform opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100"
                  >
                    Launch Case Study <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
              
              {/* Subtle Corner Accent */}
              <div className="absolute top-8 right-8 w-12 h-12 rounded-2xl glass border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-5 h-5 text-white/50" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
