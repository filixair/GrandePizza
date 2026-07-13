import React, { useState, useMemo } from 'react';
import { Sparkles, Trash2, Phone, Check, Copy } from 'lucide-react';
import { ExtraTopping } from '../types';
import { EXTRA_TOPPINGS } from '../data';

export default function PizzaComposer() {
  const [size, setSize] = useState<'30' | '40' | '50'>('40');
  const [selectedToppings, setSelectedToppings] = useState<ExtraTopping[]>([]);
  const [copiedFeedback, setCopiedFeedback] = useState(false);

  // Prices for the custom composer base: #25 "KOMPOZYCJA WŁASNA"
  const basePrices = {
    '30': 45,
    '40': 56,
    '50': 62
  };

  const maxIncludedToppings = 6;

  // Toggle topping
  const handleToppingToggle = (topping: ExtraTopping) => {
    setSelectedToppings(prev => {
      const exists = prev.find(t => t.id === topping.id);
      if (exists) {
        return prev.filter(t => t.id !== topping.id);
      } else {
        return [...prev, topping];
      }
    });
  };

  // Reset composer
  const handleReset = () => {
    setSelectedToppings([]);
  };

  // Calculate pricing
  const { basePrice, additionalSurcharge, finalPrice } = useMemo(() => {
    const base = basePrices[size];
    let surcharge = 0;
    
    const sortedToppings = [...selectedToppings].sort((a, b) => {
      const aPrice = a.prices[size];
      const bPrice = b.prices[size];
      return aPrice - bPrice; // cheapest first
    });

    if (sortedToppings.length > maxIncludedToppings) {
      const extraCount = sortedToppings.length - maxIncludedToppings;
      for (let i = 0; i < extraCount; i++) {
        surcharge += sortedToppings[i].prices[size];
      }
    }

    return {
      basePrice: base,
      additionalSurcharge: surcharge,
      finalPrice: base + surcharge
    };
  }, [size, selectedToppings]);

  // Copy list of ingredients to read on the phone
  const handleCopyRecipe = () => {
    const toppingNames = selectedToppings.length > 0 
      ? selectedToppings.map(t => t.name).join(', ')
      : 'Brak dodatkowych składników (Tylko margherita)';
    
    const recipeText = `Zamówienie Grande Pizza: Pizza nr 25 (Własna kompozycja), Rozmiar: ${size} cm. Składniki: Sos pomidorowy, ser mozzarella Galbani, oregano + ${toppingNames}. Cena: ${finalPrice.toFixed(2)} zł.`;
    
    navigator.clipboard.writeText(recipeText).then(() => {
      setCopiedFeedback(true);
      setTimeout(() => setCopiedFeedback(false), 2000);
    });
  };

  // Mapping toppings to visual markers/emojis for the graphic representation
  const getToppingEmoji = (id: string): string => {
    if (id.includes('szynka')) return '🥓';
    if (id.includes('salami')) return '🔴';
    if (id.includes('boczek')) return '🥓';
    if (id.includes('kurczak')) return '🍗';
    if (id.includes('kielbasa')) return '🌭';
    if (id.includes('tunczyk')) return '🐟';
    if (id.includes('feta') || id.includes('camembert') || id.includes('gorgonzola') || id.includes('mozzarella')) return '🧀';
    if (id.includes('oscypek')) return '🧀';
    if (id.includes('pieczarki')) return '🍄';
    if (id.includes('papryka')) return '🫑';
    if (id.includes('ananas')) return '🍍';
    if (id.includes('pomidor')) return '🍅';
    if (id.includes('cebula')) return '🧅';
    if (id.includes('ogorek')) return '🥒';
    if (id.includes('oliwki')) return '🫒';
    if (id.includes('kukurydza')) return '🌽';
    if (id.includes('jalapeno') || id.includes('chili')) return '🌶️';
    if (id.includes('rukola') || id.includes('szpinak')) return '🌿';
    if (id.includes('brokuly')) return '🥦';
    return '✨';
  };

  // Random coordinates for visual placement on the round pizza plate
  const visualToppingCoordinates = useMemo(() => {
    const coordinates: { angle: number; radius: number }[] = [];
    for (let i = 0; i < 48; i++) {
      coordinates.push({
        angle: Math.random() * 360,
        radius: 15 + Math.random() * 65
      });
    }
    return coordinates;
  }, []);

  return (
    <section id="composer" className="py-16 bg-white border-b border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Simplified Title block */}
        <div className="text-center max-w-xl mx-auto space-y-2.5 mb-10">
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-900 font-bold bg-amber-100 px-3 py-1 rounded-full border border-amber-200 flex items-center gap-1.5 w-fit mx-auto shadow-sm">
            <Sparkles className="h-3 w-3 text-amber-500 fill-amber-500" />
            Własna Receptura (#25)
          </span>
          <h2 className="font-serif text-3xl font-extrabold text-stone-900 tracking-tight leading-none">
            Kreator Własnej Kompozycji
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-light">
            Skomponuj własną pizzę! Wybierz rozmiar, dobierz <strong className="font-semibold text-stone-950">do 6 dodatków</strong> w cenie podstawy. Następnie zadzwoń i podyktuj nam składniki ze ściągawki.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="composer-grid">
          
          {/* LEFT: Topping selection panel (lg:col-span-7) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#faf7f2]/70 rounded-3xl border border-amber-900/10 p-5 sm:p-7 space-y-6 shadow-sm">
            
            <div className="space-y-4">
              {/* Step 1: Choose size */}
              <div>
                <label className="block text-[10px] font-mono text-stone-500 uppercase tracking-widest font-bold mb-1.5">
                  1. Wybierz rozmiar pizzy:
                </label>
                <div className="grid grid-cols-3 gap-1.5 bg-stone-100 p-1 rounded-2xl max-w-sm border border-stone-200">
                  {(['30', '40', '50'] as const).map(s => (
                    <button
                      key={s}
                      id={`composer-size-${s}`}
                      onClick={() => setSize(s)}
                      className={`py-2 text-xs font-mono font-bold rounded-xl transition-all cursor-pointer ${
                        size === s
                          ? 'bg-amber-800 text-white shadow-sm'
                          : 'text-stone-600 hover:text-stone-950 hover:bg-stone-50'
                      }`}
                    >
                      {s} cm
                      <span className={`block text-[8px] font-normal mt-0.5 leading-none ${size === s ? 'text-amber-100' : 'text-stone-400'}`}>
                        {basePrices[s]} zł
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Toppings selection list */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-amber-900/10 pb-1.5">
                  <label className="block text-[10px] font-mono text-stone-500 uppercase tracking-widest font-bold">
                    2. Wybierz dodatki (pierwsze 6 sztuk w cenie podstawy):
                  </label>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    selectedToppings.length <= maxIncludedToppings
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-amber-100 text-amber-900 border border-amber-200'
                  }`}>
                    Wybrano: {selectedToppings.length} / {maxIncludedToppings}
                  </span>
                </div>

                {/* Subcategory: Meats and Cheeses */}
                <div>
                  <h4 className="text-[10px] font-mono text-stone-500 font-bold mb-1.5 uppercase">🥩 Mięsa i Sery (+{size === '30' ? 4 : size === '40' ? 5 : 6} zł/szt powyżej limitu)</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {EXTRA_TOPPINGS.filter(t => t.type === 'meat_cheese').map(topping => {
                      const isSelected = selectedToppings.some(t => t.id === topping.id);
                      return (
                        <button
                          key={topping.id}
                          id={`composer-topping-${topping.id}`}
                          onClick={() => handleToppingToggle(topping)}
                          className={`px-2.5 py-2 rounded-xl text-xs text-left border flex items-center justify-between transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-amber-800 text-white font-semibold shadow-sm border-amber-900'
                              : 'bg-white border-stone-200 text-stone-700 hover:border-stone-300'
                          }`}
                        >
                          <span className="truncate">{topping.name}</span>
                          <span className={`font-mono text-[10px] ml-1 shrink-0 ${isSelected ? 'text-amber-200' : 'text-stone-400'}`}>
                            {isSelected ? '✓' : getToppingEmoji(topping.id)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Subcategory: Vegetables and Others */}
                <div className="pt-1.5">
                  <h4 className="text-[10px] font-mono text-stone-500 font-bold mb-1.5 uppercase">🥦 Warzywa i Inne (+{size === '30' ? 2 : size === '40' ? 3 : 4} zł/szt powyżej limitu)</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {EXTRA_TOPPINGS.filter(t => t.type === 'veg_dough').map(topping => {
                      const isSelected = selectedToppings.some(t => t.id === topping.id);
                      return (
                        <button
                          key={topping.id}
                          id={`composer-topping-${topping.id}`}
                          onClick={() => handleToppingToggle(topping)}
                          className={`px-2.5 py-2 rounded-xl text-xs text-left border flex items-center justify-between transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-amber-800 text-white font-semibold shadow-sm border-amber-900'
                              : 'bg-white border-stone-200 text-stone-700 hover:border-stone-300'
                          }`}
                        >
                          <span className="truncate">{topping.name}</span>
                          <span className={`font-mono text-[10px] ml-1 shrink-0 ${isSelected ? 'text-amber-200' : 'text-stone-400'}`}>
                            {isSelected ? '✓' : getToppingEmoji(topping.id)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Price block & copyable list */}
            <div className="bg-white border border-amber-900/10 rounded-2xl p-4 sm:p-5 space-y-3.5">
              <div className="flex justify-between items-start border-b border-stone-100 pb-2.5">
                <div>
                  <h4 className="font-serif font-bold text-stone-900 text-sm">Zestawienie Twojej Receptury</h4>
                  <p className="text-stone-500 text-[11px] font-light">
                    Sosy, mozzarella, oregano oraz {selectedToppings.length} wybranych dodatków.
                  </p>
                </div>
                {selectedToppings.length > 0 && (
                  <button
                    onClick={handleReset}
                    className="text-stone-400 hover:text-red-600 p-1 rounded-lg hover:bg-stone-50 transition-colors cursor-pointer"
                    title="Wyczyść wszystkie"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Price Breakdown Details */}
              <div className="space-y-1 text-[11px] text-stone-600">
                <div className="flex justify-between">
                  <span>Cena podstawowa (sos, ser, oregano):</span>
                  <span className="font-mono text-stone-950 font-bold">{basePrice.toFixed(2)} zł</span>
                </div>
                
                {selectedToppings.length > maxIncludedToppings && (
                  <div className="flex justify-between text-amber-800 font-bold bg-amber-50 p-1.5 rounded-lg border border-amber-100">
                    <span>
                      Dopłata za dodatki ({selectedToppings.length - maxIncludedToppings} ponad limit):
                    </span>
                    <span className="font-mono">+{additionalSurcharge.toFixed(2)} zł</span>
                  </div>
                )}
              </div>

              {/* Text list optimized for phone read-aloud */}
              <div className="bg-[#faf7f2] border border-amber-200 p-3 rounded-xl space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-amber-800 font-bold uppercase tracking-wider">📋 Ściągawka do telefonu:</span>
                  <button 
                    onClick={handleCopyRecipe}
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-900 hover:text-amber-950 underline cursor-pointer"
                  >
                    {copiedFeedback ? (
                      <>
                        <Check className="h-2.5 w-2.5 text-emerald-600" />
                        <span className="text-emerald-600">Skopiowano!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-2.5 w-2.5" />
                        <span>Kopiuj</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-stone-700 font-mono bg-white p-2 rounded-lg border border-stone-200/60 select-all leading-tight">
                  "Pizza nr 25, wielkość {size}cm. Dodatki: {selectedToppings.length > 0 ? selectedToppings.map(t => t.name).join(', ') : 'brak (tylko ser)'}."
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-stone-100">
                <div>
                  <span className="block text-[8px] font-mono text-stone-400 uppercase tracking-wider">Suma za pizzę</span>
                  <span className="font-mono text-xl sm:text-2xl font-black text-stone-900">{finalPrice.toFixed(2)} zł</span>
                </div>

                <a
                  href="tel:+48123456789"
                  className="w-full sm:w-auto px-5 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 rounded-xl shadow-sm cursor-pointer border border-red-500 transition-all active:scale-95"
                >
                  <Phone className="h-4 w-4 shrink-0 animate-bounce" />
                  <span>Zadzwoń i zamów kompozycję</span>
                </a>
              </div>

            </div>

          </div>

          {/* RIGHT: Visual Pizza Representation (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center bg-[#faf7f2]/30 rounded-3xl border border-amber-900/10 p-5 sm:p-6 relative min-h-[350px] lg:min-h-0">
            
            <div className="absolute top-4 left-6 text-left">
              <span className="text-[8px] font-mono text-stone-400 uppercase tracking-widest block font-bold">Podgląd ciasta</span>
              <span className="text-xs font-bold text-stone-700">Wizualizacja Twoich dodatków</span>
            </div>

            {/* Rounded Pizza Plate Container */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full bg-gradient-to-tr from-amber-900/10 to-stone-200/10 flex items-center justify-center shadow-lg border border-amber-900/10 p-1 transform hover:rotate-6 transition-transform duration-700">
              
              {/* Outer wooden plate texture */}
              <div className="absolute inset-1.5 rounded-full border-8 border-amber-900/15 bg-white shadow-inner flex items-center justify-center">
                
                {/* Pizza Crust Dough */}
                <div className="relative w-5/6 h-5/6 rounded-full bg-orange-100 border-6 border-amber-600/40 shadow-md flex items-center justify-center overflow-hidden transition-all duration-300">
                  
                  {/* Tomato Sauce Layer */}
                  <div className="absolute w-11/12 h-11/12 rounded-full bg-red-700/90 border-2 border-amber-200/30 shadow-inner flex items-center justify-center transition-all duration-300">
                    
                    {/* Cheese layer Galbani texture */}
                    <div className="absolute w-10/12 h-10/12 rounded-full bg-amber-100/85 border border-red-800/20 shadow-md flex items-center justify-center">
                      
                      {/* Cheese melt pattern lines */}
                      <div className="absolute inset-1.5 rounded-full border border-dashed border-yellow-300/60 opacity-60" />
                      
                      {/* Default Pizza elements labels/indicators inside */}
                      <div className="absolute text-center z-10 pointer-events-none opacity-20">
                        <span className="block text-[8px] font-mono font-bold uppercase tracking-widest text-stone-600">CIENKIE CIASTO</span>
                      </div>

                      {/* DYNAMIC TOPPING NODES */}
                      {selectedToppings.map((topping, index) => {
                        const countPerTopping = 4; // Render 4 emojis for each checked topping
                        
                        return Array.from({ length: countPerTopping }).map((_, subIndex) => {
                          const coordIndex = (index * countPerTopping + subIndex) % visualToppingCoordinates.length;
                          const coord = visualToppingCoordinates[coordIndex];
                          const emoji = getToppingEmoji(topping.id);
                          
                          const angleRad = (coord.angle * Math.PI) / 180;
                          const radiusPercent = coord.radius; 
                          
                          const x = 50 + (radiusPercent / 2) * Math.cos(angleRad);
                          const y = 50 + (radiusPercent / 2) * Math.sin(angleRad);

                          return (
                            <span
                              key={`${topping.id}-${subIndex}`}
                              className="absolute text-sm sm:text-base select-none"
                              style={{
                                left: `${x}%`,
                                top: `${y}%`,
                                transform: 'translate(-50%, -50%)',
                                zIndex: 10
                              }}
                              title={topping.name}
                            >
                              {emoji}
                            </span>
                          );
                        });
                      })}

                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Display count inside visual plate */}
            <p className="mt-3 text-[11px] text-stone-600 text-center font-medium">
              Sosy, ser mozzarella Galbani, oregano oraz <strong className="text-stone-850">{selectedToppings.length} dodatków</strong>.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}
