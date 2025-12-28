
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4 bg-black/80 backdrop-blur-xl border-b border-white/5' : 'py-8 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-center items-center">
        <div className="text-3xl font-bold font-heading tracking-tighter flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 animate-pulse"></div>
            <div className="absolute inset-0 w-10 h-10 rounded-xl bg-purple-500/30 blur-lg group-hover:blur-xl transition-all"></div>
          </div>
          <span className="relative">NEXUS<span className="text-purple-500">.</span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
