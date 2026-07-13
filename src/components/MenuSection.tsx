import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, AlertCircle, RefreshCw, Phone, HelpCircle, Flame, Star, Heart } from 'lucide-react';
import { PIZZAS, SAUCES, DRINKS, QUESADILLAS } from '../data';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'pizza' | 'quesadilla' | 'sauces' | 'drinks'>('all');
  const [pizzaFilter, setPizzaFilter] = useState<'all' | 'WEGE' | 'PIKANTNA' | 'MIESNA' | 'RYBA'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Track selected sizes for pizzas (defaults to 40cm)
  const [pizzaSizes, setPizzaSizes] = useState<Record<number, '30' | '40' | '50'>>(() => {
    const defaults: Record<number, '30' | '40' | '50'> = {};
    PIZZAS.forEach(p => {
      defaults[p.id] = '40';
    });
    return defaults;
  });

  const handleSizeChange = (pizzaId: number, size: '30' | '40' | '50') => {
    setPizzaSizes(prev => ({ ...prev, [pizzaId]: size }));
  };

  // Filter and search pizzas
  const filteredPizzas = useMemo(() => {
    return PIZZAS.filter(pizza => {
      // 1. Tag Filter
      if (pizzaFilter !== 'all' && !pizza.tags.includes(pizzaFilter)) {
        return false;
      }
      // 2. Search Query (name or ingredients)
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = pizza.name.toLowerCase().includes(query) || `#${pizza.number}`.includes(query);
        const matchesIngredients = pizza.ingredients.some(ing => ing.toLowerCase().includes(query));
        return matchesName || matchesIngredients;
      }
      return true;
    });
  }, [pizzaFilter, searchQuery]);

  return (
    <section id="menu" className="py-16 bg-[#fcfaf7] border-b border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block with reduced text */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-900 font-bold bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
            🍕 Domowe & Chrupiące Menu
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-none">
            Wybierz Swoje Smaki
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-light">
            Słyniemy z hojności – u nas nie znajdziesz "pustych" brzegów. Wypiekamy wyłącznie ze świeżych składników i oryginalnej Mozzarelli Galbani.
          </p>
        </div>

        {/* Simplified Cozy Ordering Guide Banner */}
        <div className="bg-[#f5ebd9]/50 rounded-2xl border border-[#ebd7bc] p-5 sm:p-6 mb-10 shadow-sm relative overflow-hidden" id="ordering-guide-banner">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold uppercase border border-red-200">
                <HelpCircle className="h-3 w-3" /> Zamówienie telefoniczne
              </span>
              <h3 className="font-serif text-base sm:text-lg font-bold text-stone-900">
                Zapisz nazwę i rozmiar pizzy, a następnie zadzwoń do nas!
              </h3>
              <p className="text-xs text-stone-600 font-light">
                Darmowa dostawa od 60 zł na terenie Krakowa lub szybki odbiór osobisty w lokalu.
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-3 bg-white border border-[#ebd7bc] px-5 py-3 rounded-xl shadow-sm">
              <div className="bg-red-100 p-2 rounded-xl text-red-600">
                <Phone className="h-5 w-5 animate-pulse" />
              </div>
              <div className="text-left">
                <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider block leading-none">Zadzwoń i zamów</span>
                <a 
                  href="tel:+48123456789"
                  className="text-stone-900 font-mono font-bold text-base sm:text-lg hover:text-red-600 transition-colors"
                >
                  +48 123 456 789
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Global Search & Filters Toolbar */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-4 mb-8 space-y-4" id="menu-toolbar">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              <input
                id="menu-search-input"
                type="text"
                placeholder="Wyszukaj np. Margherita, pieczarki, boczkiem..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#fdfaf7] border border-stone-200 hover:border-stone-300 focus:border-amber-800 focus:bg-white text-stone-850 rounded-xl pl-10 pr-4 py-2.5 text-xs transition-all focus:outline-none"
              />
            </div>

            {/* Category Select Buttons */}
            <div className="flex flex-wrap gap-1" id="category-tabs">
              {[
                { id: 'all', label: 'Wszystko' },
                { id: 'pizza', label: '🍕 Pizze' },
                { id: 'quesadilla', label: '🌮 Quesadillas' },
                { id: 'sauces', label: '🍅 Sosy' },
                { id: 'drinks', label: '🥤 Napoje' },
              ].map(cat => (
                <button
                  key={cat.id}
                  id={`cat-tab-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id as any)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-amber-800 text-amber-50 shadow-sm'
                      : 'bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

          </div>

          {/* Pizza Specific Sub-Filters */}
          {(activeCategory === 'all' || activeCategory === 'pizza') && (
            <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-stone-100" id="pizza-subfilters">
              <span className="text-[10px] font-mono font-bold uppercase text-stone-400 tracking-wider flex items-center gap-1 mr-1.5">
                <SlidersHorizontal className="h-3 w-3" />
                Filtruj:
              </span>
              {[
                { id: 'all', label: 'Wszystkie' },
                { id: 'WEGE', label: '🌱 Wege' },
                { id: 'PIKANTNA', label: '🌶️ Na Ostro' },
                { id: 'MIESNA', label: '🥩 Mięsne' },
                { id: 'RYBA', label: '🐟 Ryby & Owoce' },
              ].map(sub => (
                <button
                  key={sub.id}
                  id={`pizza-sub-${sub.id}`}
                  onClick={() => setPizzaFilter(sub.id as any)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    pizzaFilter === sub.id
                      ? 'bg-amber-100 text-amber-950 font-bold border border-amber-200/50'
                      : 'bg-stone-50 hover:bg-stone-100 text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ----------------- PIZZA SECTION ----------------- */}
        {(activeCategory === 'all' || activeCategory === 'pizza') && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl sm:text-2xl font-black text-stone-950 flex items-center gap-2">
                <span>🍕 Nasze Wyjątkowe Pizze</span>
                <span className="text-xs font-mono text-stone-400 font-normal">({filteredPizzas.length})</span>
              </h3>
              <div className="hidden sm:flex items-center gap-1 text-[11px] font-mono text-amber-900 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-100">
                <Flame className="h-3 w-3 text-red-600" />
                <span>Rozmiary: 30cm, 40cm, 50cm</span>
              </div>
            </div>

            {filteredPizzas.length === 0 ? (
              <div className="bg-white rounded-xl border border-stone-200 p-10 text-center text-stone-500" id="no-pizza-found">
                <AlertCircle className="h-8 w-8 text-stone-400 mx-auto mb-2" />
                <p className="font-medium text-stone-700">Brak pozycji spełniających kryteria.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setPizzaFilter('all'); }}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700 underline cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" /> Resetuj filtry
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="pizza-grid">
                {filteredPizzas.map((pizza) => {
                  const size = pizzaSizes[pizza.id];
                  const price = pizza.prices[size];

                  return (
                    <div 
                      key={pizza.id}
                      id={`pizza-card-${pizza.id}`}
                      className="bg-white rounded-2xl border border-stone-200 hover:border-amber-800/20 hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                    >
                      {/* Top Header Row of card */}
                      <div className="p-5 sm:p-6 space-y-4 flex-grow">
                        <div className="flex justify-between items-start gap-2">
                          <div className="flex items-start gap-2">
                            <span className="bg-amber-900 text-amber-50 text-xs font-mono font-bold h-6.5 w-6.5 rounded-full flex items-center justify-center shrink-0 shadow-sm border border-amber-950">
                              {pizza.number}
                            </span>
                            <div>
                              <h4 className="font-serif text-base sm:text-lg font-black text-stone-900 group-hover:text-red-600 transition-colors">
                                {pizza.name}
                              </h4>
                              <p className="text-[9px] font-mono text-stone-400 mt-0.5">Pozycja nr {pizza.number}</p>
                            </div>
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-0.5 justify-end">
                            {pizza.tags.map(tag => (
                              <span 
                                key={tag} 
                                className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                                  tag === 'WEGE' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                                  tag === 'PIKANTNA' ? 'bg-red-50 text-red-700 border border-red-100 animate-pulse' :
                                  tag === 'SEROWA' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                                  tag === 'RYBA' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                                  'bg-stone-50 text-stone-600 border border-stone-100'
                                }`}
                              >
                                {tag === 'WEGE' ? '🌱 Wege' : tag === 'PIKANTNA' ? '🌶️ Pikantna' : tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Ingredients List */}
                        <div className="pt-2.5 border-t border-stone-100">
                          <p className="text-stone-700 text-xs sm:text-sm leading-relaxed capitalize-first font-light">
                            {pizza.ingredients.join(', ')}.
                          </p>
                        </div>

                        {/* Sizes Selector with highlighted styling */}
                        <div className="pt-3">
                          <div className="grid grid-cols-3 gap-1 bg-[#faf7f2] p-1 rounded-xl border border-stone-200">
                            {(['30', '40', '50'] as const).map(s => (
                              <button
                                key={s}
                                type="button"
                                id={`pizza-${pizza.id}-size-${s}`}
                                onClick={() => handleSizeChange(pizza.id, s)}
                                className={`py-1.5 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer ${
                                  size === s
                                    ? 'bg-amber-800 text-white shadow-sm'
                                    : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100/50'
                                }`}
                              >
                                {s} cm
                                <span className={`block text-[8px] font-normal mt-0.5 leading-none ${size === s ? 'text-amber-100' : 'text-stone-400'}`}>
                                  {pizza.prices[s]} zł
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Highlighted Price & Phone CTA */}
                      <div className="p-4 sm:p-5 border-t border-stone-100 bg-[#fbf9f6] flex items-center justify-between gap-3">
                        <div>
                          <span className="block text-[8px] font-mono text-stone-400 uppercase tracking-wider font-semibold">Cena ({size}cm)</span>
                          <span className="font-mono text-lg sm:text-xl font-black text-stone-900">
                            {price.toFixed(2)} zł
                          </span>
                        </div>

                        <a
                          href="tel:+48123456789"
                          className="inline-flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-2.5 rounded-xl shadow-sm transition-all active:scale-95 cursor-pointer border border-red-500"
                        >
                          <Phone className="h-3 w-3 shrink-0" />
                          <span>Zadzwoń & Zamów</span>
                        </a>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ----------------- QUESADILLAS SECTION ----------------- */}
        {(activeCategory === 'all' || activeCategory === 'quesadilla') && (
          <div className="mt-16 space-y-4">
            <div className="border-t-2 border-dashed border-amber-900/10 pt-12">
              <h3 className="font-serif text-xl sm:text-2xl font-black text-stone-900 flex items-center gap-1.5">
                <span>🌮 Chrupiąca Quesadilla 30 cm</span>
              </h3>
              <p className="text-stone-600 text-xs sm:text-sm font-light mt-1">
                Złocista tortilla zapiekana z serem mozzarella Galbani podawana prosto z pieca.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="quesadilla-grid">
              {QUESADILLAS.map((qd) => (
                <div 
                  key={qd.id}
                  id={`quesadilla-${qd.id}`} 
                  className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-md transition-shadow"
                >
                  <div className="space-y-1 flex-grow">
                    <div className="flex items-center gap-2">
                      <span className="bg-amber-100 text-amber-950 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border border-amber-200">
                        30cm
                      </span>
                      <h4 className="font-serif text-base font-bold text-stone-900">{qd.name}</h4>
                    </div>
                    <p className="text-stone-600 text-xs capitalize-first font-light">
                      Farsz: {qd.ingredients.join(', ')}.
                    </p>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto gap-4 sm:border-l sm:border-stone-100 sm:pl-5 shrink-0">
                    <div className="text-left sm:text-right">
                      <span className="block text-[8px] font-mono text-stone-400 uppercase tracking-wider">Cena</span>
                      <span className="font-mono text-base font-extrabold text-stone-950">{qd.price.toFixed(2)} zł</span>
                    </div>
                    
                    <a
                      href="tel:+48123456789"
                      className="px-3 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-all active:scale-95"
                    >
                      <Phone className="h-3 w-3 shrink-0 text-amber-400" />
                      <span>Zamów</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ----------------- SAUCES & DRINKS SECTION ----------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16 border-t-2 border-dashed border-amber-900/10 pt-12">
          
          {/* SAUCES PANEL */}
          {(activeCategory === 'all' || activeCategory === 'sauces') && (
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-1.5">
                🍅 Sosy Domowe
              </h3>
              <p className="text-stone-500 text-xs font-light">
                Zawsze świeżo przygotowywane u nas na bazie jogurtu i dojrzałych pomidorów.
              </p>
              
              <div className="bg-white rounded-2xl border border-stone-200 p-5 divide-y divide-stone-100 shadow-sm" id="sauces-list">
                {SAUCES.map((sauce, idx) => (
                  <div key={idx} className="py-2.5 flex justify-between items-center first:pt-0 last:pb-0">
                    <div>
                      <h4 className="font-serif text-sm font-bold text-stone-900 flex items-center gap-1">
                        {sauce.name}
                        {sauce.name.includes("pomidorowy") && <Heart className="h-3 w-3 text-red-500 fill-red-500" />}
                      </h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-stone-900">{sauce.price.toFixed(2)} zł</span>
                      <a 
                        href="tel:+48123456789"
                        className="p-1.5 bg-stone-50 hover:bg-amber-100 hover:text-amber-950 text-stone-600 rounded-lg transition-colors cursor-pointer"
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DRINKS PANEL */}
          {(activeCategory === 'all' || activeCategory === 'drinks') && (
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-1.5">
                🥤 Zimne Napoje
              </h3>
              <p className="text-stone-500 text-xs font-light">
                Schłodzone, idealne orzeźwienie po obfitej uczcie.
              </p>

              <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4 shadow-sm" id="drinks-list">
                {DRINKS.map((drink) => (
                  <div key={drink.id} className="pb-3.5 last:pb-0 border-b border-stone-100 last:border-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h4 className="font-serif text-sm font-bold text-stone-900">{drink.name}</h4>
                    <div className="flex flex-wrap gap-2">
                      {drink.sizes.map((size, sIdx) => {
                        return (
                          <div 
                            key={sIdx} 
                            className="bg-stone-50 rounded-xl px-3 py-1.5 border border-stone-200 flex items-center gap-3 hover:border-amber-900/10 transition-colors"
                          >
                            <span className="font-mono text-[11px] text-stone-600">{size.volume}</span>
                            <span className="font-mono text-xs font-extrabold text-red-600">{size.price.toFixed(2)} zł</span>
                            <a
                              href="tel:+48123456789"
                              className="p-1 bg-white hover:bg-amber-100 rounded-md transition-all cursor-pointer border border-stone-200"
                            >
                              <Phone className="h-3 w-3 text-stone-700" />
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
