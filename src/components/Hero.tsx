import { ArrowRight, Star, Phone } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  const heroImageSrc = new URL('../assets/images/grande_pizza_hero_1783594041662.jpg', import.meta.url).href;

  return (
    <section id="hero" className="relative bg-[#faf7f2] overflow-hidden py-10 md:py-16 border-b border-amber-900/10">
      {/* Decorative Warm Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-50/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 bg-amber-100 border border-amber-200/80 text-amber-900 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider shadow-sm" id="hero-badge">
              <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
              <span>Domowa Pizzeria z Krakowa</span>
            </div>

            {/* Main Headings */}
            <div className="space-y-3">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-stone-900 leading-tight tracking-tight" id="hero-title">
                Domowa pizza,<br />
                <span className="text-red-600 relative inline-block">
                  bogata w składniki
                  <span className="absolute bottom-1 left-0 w-full h-1 bg-amber-400 rounded-full opacity-60 -z-10" />
                </span>
                {' '}i pełna serca!
              </h1>
              
              <p className="text-sm sm:text-base text-stone-700 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                Pieczemy na chrupiącym cieście według rodzinnej receptury. Każda pizza to obfita porcja oryginalnego sera Mozzarella Galbani, gęstego sosu pomidorowego i świeżych dodatków. <strong className="font-medium text-stone-900">Zamów telefonicznie – odbierz osobiście lub poproś o ciepłą dostawę!</strong>
              </p>
            </div>

            {/* Slogans Row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5" id="hero-slogans">
              <span className="bg-white border border-amber-200 text-stone-700 px-3 py-1.5 rounded-xl text-xs font-medium shadow-sm flex items-center gap-1 hover:border-red-300 transition-colors">
                🍕 <strong className="font-semibold text-red-600">Pizza na bogato</strong>
              </span>
              <span className="bg-white border border-amber-200 text-stone-700 px-3 py-1.5 rounded-xl text-xs font-medium shadow-sm flex items-center gap-1 hover:border-red-300 transition-colors">
                🍅 <strong className="font-semibold text-red-600">Najlepsze składniki</strong>
              </span>
              <span className="bg-white border border-amber-200 text-stone-700 px-3 py-1.5 rounded-xl text-xs font-medium shadow-sm flex items-center gap-1 hover:border-red-300 transition-colors">
                🔥 <strong className="font-semibold text-red-600">Domowy piec</strong>
              </span>
            </div>

            {/* CTA Buttons - menu is highly emphasized! */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3.5 pt-2" id="hero-actions">
              <button
                id="hero-view-menu-btn"
                onClick={() => onScrollToSection('menu')}
                className="inline-flex items-center justify-center gap-2 bg-amber-800 hover:bg-amber-900 text-amber-50 font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-amber-900/10 transition-all hover:translate-y-[-1px] cursor-pointer text-sm sm:text-base"
              >
                <span>Zobacz Pyszne Menu</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
              
              <a
                id="hero-call-btn"
                href="tel:+48123456789"
                className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-red-600/10 transition-all hover:translate-y-[-1px] cursor-pointer border border-red-500 text-sm sm:text-base"
              >
                <Phone className="h-4 w-4 shrink-0 animate-pulse" />
                <span>Zadzwoń: +48 123 456 789</span>
              </a>
            </div>

            {/* Quick Practical Info badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-amber-900/10" id="hero-features-grid">
              <div className="text-left">
                <span className="block text-[9px] font-mono text-amber-800 uppercase tracking-wider font-semibold">Udogodnienia</span>
                <span className="text-xs font-bold text-stone-800">Wejście bez barier</span>
              </div>
              <div className="text-left">
                <span className="block text-[9px] font-mono text-amber-800 uppercase tracking-wider font-semibold">Postój</span>
                <span className="text-xs font-bold text-stone-800">Darmowy parking</span>
              </div>
              <div className="text-left">
                <span className="block text-[9px] font-mono text-amber-800 uppercase tracking-wider font-semibold">Ser Mozzarella</span>
                <span className="text-xs font-bold text-stone-800">100% Galbani</span>
              </div>
              <div className="text-left">
                <span className="block text-[9px] font-mono text-amber-800 uppercase tracking-wider font-semibold">Lokalność</span>
                <span className="text-xs font-bold text-stone-800">Rodzinny biznes</span>
              </div>
            </div>

          </div>

          {/* Hero Image / Display Panel */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Visual background plate */}
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-400/20 to-red-500/10 rounded-3xl -rotate-2 transform scale-102 pointer-events-none" />
            
            <div className="relative bg-white p-2 rounded-3xl shadow-2xl border border-amber-900/10 w-full transform hover:rotate-1 hover:scale-101 transition-all duration-500 overflow-hidden">
              <img
                src={heroImageSrc}
                alt="Chrupiąca, świeżo upieczona pizza z puszystymi brzegami"
                className="rounded-2xl w-full object-cover aspect-[4/3] sm:aspect-[1.5] lg:aspect-square h-auto"
                referrerPolicy="no-referrer"
              />
              
              {/* Dynamic tag overlay */}
              <div className="absolute bottom-5 right-5 bg-stone-900/95 backdrop-blur-sm text-white py-2 px-3 rounded-xl shadow-lg border border-stone-800 max-w-[180px]">
                <p className="text-[9px] font-mono text-amber-400 uppercase tracking-widest font-bold">Nasza Duma</p>
                <p className="text-[11px] font-medium text-stone-200 mt-0.5">Domowy wypiek, złociste brzegi, biesiada smaku!</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
