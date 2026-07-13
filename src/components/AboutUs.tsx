import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, CheckCircle2, MessageSquare, Car, Accessibility, Heart, Landmark } from 'lucide-react';

export default function AboutUs() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Use the exact generated interior image path
  const interiorImageSrc = new URL('../assets/images/grande_pizza_interior_1783594058147.jpg', import.meta.url).href;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="about" className="py-16 bg-stone-50 border-b border-stone-200 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* LEFT: About Us text and Interior Image (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-red-600 font-bold bg-red-50 px-3 py-1 rounded-full border border-red-100 w-fit block">
                Z miłości do tradycji
              </span>
              <h2 className="font-serif text-3xl font-extrabold text-stone-900 tracking-tight">
                Mała Pizzeria z Wielkim Sercem
              </h2>
            </div>

            <div className="text-stone-600 text-sm leading-relaxed space-y-3 font-sans font-light">
              <p>
                GRANDE PIZZA to w 100% rodzinna pizzeria o kameralnym, swobodnym klimacie. Od początku zależy nam na jednym: pysznej, domowej pizzy obfitej w świeże, hojne składniki.
              </p>
              <p>
                Nasze ciasto dojrzewa powoli, dzięki czemu po wypieczeniu jest <strong className="font-semibold text-stone-850">cienkie, chrupiące, a zarazem idealnie puszyste i miękkie na brzegach</strong>.
              </p>
            </div>

            {/* Practical information highlights list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="about-practical-specs">
              <div className="bg-white p-3.5 rounded-xl border border-stone-200 flex gap-3 items-start shadow-sm">
                <div className="p-1.5 bg-amber-50 text-amber-700 rounded-lg border border-amber-100 shrink-0">
                  <Accessibility className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-xs">Wejście bez barier</h4>
                  <p className="text-stone-500 text-[11px] mt-0.5 leading-tight font-light">
                    Całkowicie płaskie wejście ułatwia swobodny dostęp każdemu gościowi.
                  </p>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-stone-200 flex gap-3 items-start shadow-sm">
                <div className="p-1.5 bg-red-50 text-red-700 rounded-lg border border-red-100 shrink-0">
                  <Car className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-xs">Bezpłatny parking</h4>
                  <p className="text-stone-500 text-[11px] mt-0.5 leading-tight font-light">
                    Darmowe miejsca postojowe bezpośrednio przed lokalem oraz wzdłuż ulicy.
                  </p>
                </div>
              </div>
            </div>

            {/* Generated interior image display */}
            <div className="relative bg-white p-2 rounded-2xl border border-stone-200 shadow-md overflow-hidden max-w-xl">
              <img
                src={interiorImageSrc}
                alt="Wnętrze rodzinnej pizzerii Grande Pizza"
                className="rounded-xl w-full object-cover aspect-[21/9] max-h-48 filter saturate-[0.95]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-stone-950/80 backdrop-blur-sm text-white px-2.5 py-0.5 rounded text-[10px] font-medium">
                Domowe wnętrze pizzerii
              </div>
            </div>

          </div>

          {/* RIGHT: Contact Information & Interactive Form (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Quick contact and hours panel */}
            <div className="bg-zinc-900 text-white rounded-2xl p-5 sm:p-6 space-y-4 shadow-lg border border-zinc-800" id="contact-info-panel">
              <h3 className="font-serif text-lg font-bold border-b border-zinc-800 pb-2.5">
                Informacje Praktyczne
              </h3>

              <div className="space-y-3 text-xs font-sans font-light text-stone-300">
                <div className="flex gap-3 items-start">
                  <MapPin className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium text-xs">Adres</strong>
                    <span>ul. Słoneczna 15, 31-000 Kraków, Polska</span>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <Phone className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium text-xs">Zamówienia telefoniczne</strong>
                    <a href="tel:123456789" className="text-red-400 hover:underline font-mono font-bold text-sm block">
                      +48 123 456 789
                    </a>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <Clock className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium text-xs">Godziny otwarcia</strong>
                    <div className="grid grid-cols-2 gap-x-2 text-[11px] mt-0.5">
                      <span>Poniedziałek - Sobota:</span>
                      <span className="font-mono text-white">12:00 - 22:00</span>
                      <span>Niedziela:</span>
                      <span className="font-mono text-white">13:00 - 21:00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Contact Form Card */}
            <div className="bg-white rounded-2xl border border-stone-200/80 p-5 sm:p-6 shadow-sm" id="contact-form-card">
              <h3 className="font-serif text-base font-bold text-stone-900 mb-1 flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-red-600" />
                Masz pytania? Napisz do Nas
              </h3>
              <p className="text-[11px] text-stone-500 mb-3.5 leading-normal font-light">
                Chcesz zapytać o składniki lub zamówić pizzę na imprezę firmową? Napisz do nas!
              </p>

              {isSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-xl flex items-start gap-2.5 animate-fade-in" id="contact-form-success">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs">Wiadomość wysłana!</h4>
                    <p className="text-[11px] text-emerald-700 mt-0.5 leading-normal">
                      Odpowiemy najszybciej jak to możliwe!
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3" id="contact-inner-form">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-700 mb-0.5">Imię</label>
                      <input
                        id="contact-input-name"
                        type="text"
                        placeholder="Imię"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-200 focus:border-stone-400 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-stone-700 mb-0.5">E-mail</label>
                      <input
                        id="contact-input-email"
                        type="email"
                        placeholder="E-mail"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-200 focus:border-stone-400 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-700 mb-0.5">Wiadomość</label>
                    <textarea
                      id="contact-input-msg"
                      placeholder="Napisz o co chcesz zapytać..."
                      required
                      rows={2}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-200 focus:border-stone-400 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:bg-white resize-none"
                    />
                  </div>

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold uppercase tracking-wider py-2.5 rounded-xl text-[10px] shadow-sm transition-all active:scale-98 cursor-pointer"
                  >
                    Wyślij wiadomość
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
