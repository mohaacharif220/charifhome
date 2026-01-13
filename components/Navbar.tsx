
import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-6 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-4' : 'bg-transparent text-white'
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-serif tracking-tighter">
          CHARIF<span className="font-light">HOME</span>
        </div>
        
        <div className="hidden md:flex space-x-8 text-[11px] uppercase tracking-[0.2em] font-medium">
          <a href="#" className="hover:opacity-60 transition-opacity">Inicio</a>
          <a href="#propiedades" className="hover:opacity-60 transition-opacity">Propiedades</a>
          <a href="#" className="hover:opacity-60 transition-opacity">Servicios</a>
          <a href="#" className="hover:opacity-60 transition-opacity">Sobre Nosotros</a>
          <a href="#" className="hover:opacity-60 transition-opacity">Contacto</a>
        </div>

        <button className={`border px-6 py-2 text-[10px] uppercase tracking-widest transition-all duration-300 ${
          isScrolled ? 'border-stone-900 hover:bg-stone-900 hover:text-white' : 'border-white hover:bg-white hover:text-stone-900'
        }`}>
          Agendar Cita
        </button>
      </div>
    </nav>
  );
};
