import { Image, ZoomIn, Heart, Sparkles, Utensils } from 'lucide-react';
import { useState } from 'react';

interface Photo {
  id: number;
  src: string;
  title: string;
  desc: string;
  badge: string;
}

const GALLERY_PHOTOS: Photo[] = [
  {
    id: 1,
    src: new URL('../assets/images/fresh_baked_pizza_1783683601655.jpg', import.meta.url).href,
    title: "Chrupiące Rękodzieło",
    desc: "Każde ciasto wyrabiamy ręcznie z najwyższej jakości mąki, pozwalając mu dojrzewać przez 24 godziny.",
    badge: "Świeży Wypiek"
  },
  {
    id: 2,
    src: new URL('../assets/images/cozy_pizza_table_1783683587496.jpg', import.meta.url).href,
    title: "Domowa Biesiada",
    desc: "Miejsce na wspólne chwile z najbliższymi przy pachnącej, gorącej pizzy w blasku ciepłych świec.",
    badge: "Rodzinna Atmosfera"
  },
  {
    id: 3,
    src: new URL('../assets/images/grande_pizza_interior_1783594058147.jpg', import.meta.url).href,
    title: "Kameralne Wnętrze",
    desc: "Ciepłe światło, zapach drewna i rodzinne pamiątki tworzą atmosferę, w której poczujesz się jak w domu.",
    badge: "Nasza Pizzeria"
  },
  {
    id: 4,
    src: new URL('../assets/images/grande_pizza_hero_1783594041662.jpg', import.meta.url).href,
    title: "Nasza Duma",
    desc: "Obfitość świeżych składników i idealnie stopiony ser Mozzarella Galbani na rumianym cieście.",
    badge: "Grande Pizza"
  }
];

export default function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <section className="bg-[#f5ebd9]/30 py-20 border-t border-b border-[#ebd7bc]" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-mono uppercase tracking-wider mb-4 border border-amber-200">
            <Image className="h-3 w-3 text-amber-700" />
            <span>Domowa Galeria</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight leading-tight">
            Rozgość się wzrokiem w Grande Pizza
          </h2>
          <p className="mt-4 text-stone-600 text-sm sm:text-base font-light leading-relaxed max-w-xl mx-auto">
            Zajrzyj do naszego przytulnego wnętrza i zobacz, jak powstają nasze legendarne, bogate kompozycje. Zdjęcia przedstawiają nasze autentyczne wypieki i domowy klimat.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GALLERY_PHOTOS.map((photo) => (
            <div 
              key={photo.id}
              className="bg-white p-4 rounded-2xl border border-stone-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
              id={`gallery-item-${photo.id}`}
            >
              {/* Photo Image Container */}
              <div className="relative aspect-square overflow-hidden rounded-xl bg-stone-100 mb-4 cursor-pointer" onClick={() => setSelectedPhoto(photo)}>
                <img 
                  src={photo.src} 
                  alt={photo.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white/95 text-stone-800 p-2.5 rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <ZoomIn className="h-5 w-5 text-amber-800" />
                  </span>
                </div>
                <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-amber-800 border border-amber-100 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider shadow-sm font-semibold">
                  {photo.badge}
                </span>
              </div>

              {/* Description */}
              <div className="space-y-1.5 flex-grow">
                <h3 className="font-serif text-base font-bold text-stone-950 flex items-center gap-1.5 justify-between">
                  <span>{photo.title}</span>
                  {photo.id % 2 === 0 ? (
                    <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  ) : (
                    <Utensils className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                  )}
                </h3>
                <p className="text-stone-600 text-xs font-sans font-light leading-relaxed">
                  {photo.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Photorealistic full view modal */}
        {selectedPhoto && (
          <div 
            className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <div 
              className="bg-white p-4 sm:p-6 rounded-3xl max-w-3xl w-full border border-stone-200/20 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900 font-mono text-sm h-8 w-8 rounded-full flex items-center justify-center transition-colors shadow"
              >
                ✕
              </button>
              
              <div className="aspect-[4/3] sm:aspect-[16/9] overflow-hidden rounded-2xl bg-stone-900">
                <img 
                  src={selectedPhoto.src} 
                  alt={selectedPhoto.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-4 sm:mt-6 flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <span className="inline-block bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">
                    {selectedPhoto.badge}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-stone-950 mt-1">{selectedPhoto.title}</h3>
                  <p className="text-stone-600 text-sm font-sans font-light leading-relaxed max-w-2xl">{selectedPhoto.desc}</p>
                </div>
                
                <button 
                  onClick={() => setSelectedPhoto(null)} 
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold text-xs py-2 px-4 rounded-xl shadow-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Zamknij widok
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
