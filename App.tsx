
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { PropertyCard } from './components/PropertyCard';
import { PROPERTIES } from './constants';
import { FilterType } from './types';

const App: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('Todos');

  const filteredProperties = PROPERTIES.filter(p => 
    filter === 'Todos' || p.category === filter
  );

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=2500" 
            className="w-full h-full object-cover scale-105"
            alt="Luxury home in Madrid"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.5em] mb-6 opacity-80 animate-pulse">
            Bienvenido a la Excelencia Inmobiliaria
          </p>
          <h1 className="font-serif text-5xl md:text-8xl mb-8 leading-tight">
            Descubre tu oasis <br/> en Madrid
          </h1>
          <p className="text-sm md:text-lg font-light tracking-wide max-w-2xl mx-auto mb-10 opacity-90">
            Propiedades exclusivas seleccionadas para quienes buscan un estilo de vida inigualable en la capital española.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#propiedades" 
              className="bg-white text-stone-900 px-10 py-4 text-[11px] uppercase tracking-widest hover:bg-stone-100 transition-colors"
            >
              Ver Propiedades
            </a>
            <button className="border border-white text-white px-10 py-4 text-[11px] uppercase tracking-widest hover:bg-white hover:text-stone-900 transition-all">
              Vender mi Propiedad
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-[10px] uppercase tracking-widest animate-bounce">
          Desliza para explorar
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-8">Redefiniendo el Lujo en el Corazón de España</h2>
          <p className="text-stone-500 leading-relaxed font-light text-lg">
            En <strong>CharifHome</strong>, no solo vendemos propiedades; seleccionamos historias. Cada residencia en nuestro portafolio cumple con los más altos estándares de diseño, ubicación y exclusividad. Desde áticos históricos en Chamberí hasta villas vanguardistas en La Moraleja.
          </p>
        </div>
      </section>

      {/* Properties Section */}
      <section id="propiedades" className="py-20 px-6 md:px-12 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-2">Nuestro Catálogo</p>
              <h2 className="font-serif text-4xl">Propiedades Exclusivas</h2>
            </div>
            
            <div className="flex gap-8 text-[11px] uppercase tracking-widest border-b border-stone-200 pb-2">
              {(['Todos', 'Venta', 'Alquiler'] as FilterType[]).map((f) => (
                <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`transition-colors relative pb-2 ${filter === f ? 'text-stone-900' : 'text-stone-400 hover:text-stone-600'}`}
                >
                  {f}
                  {filter === f && <div className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-stone-900"></div>}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {filteredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <div className="text-center py-20 text-stone-400">
              No se encontraron propiedades en esta categoría actualmente.
            </div>
          )}
        </div>
      </section>

      {/* Quote Section */}
      <section className="relative h-[60vh] flex items-center justify-center text-white text-center bg-stone-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          alt="Madrid Skyline"
        />
        <div className="relative z-10 px-6 max-w-3xl">
          <h3 className="font-serif text-3xl md:text-5xl italic mb-6">"El hogar no es solo un lugar, es un sentimiento de pertenencia."</h3>
          <div className="w-12 h-[1px] bg-white/50 mx-auto mb-6"></div>
          <p className="uppercase tracking-[0.3em] text-[10px]">CharifHome Philosophy</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-24 pb-12 px-6 md:px-12 border-t border-stone-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-1">
            <div className="text-2xl font-serif tracking-tighter mb-8">
              CHARIF<span className="font-light">HOME</span>
            </div>
            <p className="text-stone-500 text-sm font-light leading-loose">
              Especialistas en el mercado inmobiliario de ultra-lujo en Madrid. Compromiso, discreción y excelencia en cada transacción.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-semibold mb-8">Descubrir</h4>
            <ul className="space-y-4 text-stone-500 text-sm font-light">
              <li><a href="#" className="hover:text-stone-900 transition-colors">Propiedades en Venta</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Alquileres de Lujo</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Inversiones Inmobiliarias</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Gestión de Patrimonio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-semibold mb-8">Compañía</h4>
            <ul className="space-y-4 text-stone-500 text-sm font-light">
              <li><a href="#" className="hover:text-stone-900 transition-colors">Nuestra Historia</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Carreras</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Blog de Estilo de Vida</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-semibold mb-8">Contacto</h4>
            <ul className="space-y-4 text-stone-500 text-sm font-light">
              <li>Calle de Claudio Coello, 104<br/>28006, Madrid</li>
              <li>+34 912 345 678</li>
              <li>info@charifhome.com</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-12 border-t border-stone-100 flex flex-col md:row justify-between items-center gap-6">
          <div className="text-[10px] text-stone-400 uppercase tracking-widest">
            © {new Date().getFullYear()} CharifHome Real Estate. Todos los derechos reservados.
          </div>
          <div className="flex gap-8 text-[10px] text-stone-400 uppercase tracking-widest">
            <a href="#" className="hover:text-stone-900">Privacidad</a>
            <a href="#" className="hover:text-stone-900">Términos</a>
            <a href="#" className="hover:text-stone-900">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
