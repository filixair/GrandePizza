import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import PizzaComposer from './components/PizzaComposer';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';
import { Star, ShieldCheck, Heart, Sparkles, MapPin, PhoneCall } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('menu');

  // Smooth scroll helper
  const handleScrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80; // height of our sticky navigation
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Monitor scroll positioning to update active navigation state
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'menu', 'composer', 'reviews', 'gallery', 'about'];
      const scrollPosition = window.scrollY + 120; // offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#faf7f2] text-stone-800 flex flex-col font-sans" id="grande-pizza-app">
      
      {/* Sticky Header */}
      <Header
        activeSection={activeSection}
        onScrollToSection={handleScrollToSection}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onScrollToSection={handleScrollToSection} />

        {/* Brand Promise Banner (Domowy, warm wood look) */}
        <section className="bg-stone-900 text-stone-100 py-16 border-y border-stone-850 shadow-inner" id="brand-promise">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              
              <div className="space-y-3.5 p-6 rounded-2xl bg-stone-850/50 border border-stone-800 hover:bg-stone-850 hover:border-amber-900/20 transition-all duration-300">
                <div className="h-12 w-12 bg-red-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                  <Star className="h-6 w-6 text-white fill-white" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">Ciepła, domowa atmosfera</h3>
                <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                  Jesteśmy rodzinną pizzerią o kameralnym, swobodnym klimacie. Nie larpujemy technologii – u nas liczy się ciepłe słowo, zapach drewna i pyszny smak.
                </p>
              </div>

              <div className="space-y-3.5 p-6 rounded-2xl bg-stone-850/50 border border-stone-800 hover:bg-stone-850 hover:border-amber-900/20 transition-all duration-300">
                <div className="h-12 w-12 bg-amber-500 rounded-full flex items-center justify-center mx-auto shadow-md">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">Zawsze hojne porcje</h3>
                <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                  Nigdy nie oszczędzamy na składnikach! Każdy wypiek bierzemy pod swoją odpowiedzialność, obficie sypiąc wysokiej jakości dodatki i ciągnący się ser mozzarella.
                </p>
              </div>

              <div className="space-y-3.5 p-6 rounded-2xl bg-stone-850/50 border border-stone-800 hover:bg-stone-850 hover:border-amber-900/20 transition-all duration-300">
                <div className="h-12 w-12 bg-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                  <ShieldCheck className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">Proste telefoniczne zamawianie</h3>
                <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                  Bez skomplikowanych formularzy i koszyków. Dzwonisz, rozmawiasz z nami bezpośrednio, podajesz co chcesz, a my wypiekamy z miłością na podaną godzinę!
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Menu Section (Highly prominent, no cart, phone call to action) */}
        <MenuSection />

        {/* Custom Pizza Composer Tool (Visualizer + Dictate script) */}
        <PizzaComposer />

        {/* Customer Reviews Section */}
        <Reviews />

        {/* Cozy Photo Gallery */}
        <Gallery />

        {/* About us, Opening hours, Contact & Accessibility details */}
        <AboutUs />
      </main>

      {/* Cozy Footer */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* Floating prompt to call instead of floating tracker */}
      <div className="fixed bottom-6 right-6 z-40 animate-bounce" id="floating-call-btn">
        <a
          href="tel:+48123456789"
          className="flex items-center gap-2 bg-red-600 text-white px-4.5 py-3 rounded-full shadow-2xl shadow-red-600/30 border border-red-500 font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-red-700 transition-colors cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <PhoneCall className="h-4 w-4 text-white" />
          <span>Zadzwoń i zamów: +48 123 456 789</span>
        </a>
      </div>

    </div>
  );
}
