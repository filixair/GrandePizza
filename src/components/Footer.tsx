import { Pizza, Facebook, Instagram, Heart, Star } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-white border-t border-stone-800" id="main-footer">
      
      {/* Upper part */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          {/* Col 1: Branding and description (md:col-span-6) */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="bg-amber-800 text-white p-2 rounded-xl">
                <Pizza className="h-5 w-5" />
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-tight text-white block leading-none">
                  GRANDE <span className="text-red-500">PIZZA</span>
                </span>
                <span className="text-[9px] font-mono uppercase tracking-widest text-stone-400 block mt-0.5 font-medium">
                  rodzinna pizzeria z krakowa
                </span>
              </div>
            </div>

            <p className="text-stone-400 text-xs sm:text-sm font-sans font-light max-w-md leading-relaxed">
              Jesteśmy małą, rodzinną pizzerią z kameralnym, swobodnym klimatem. Słyniemy z hojności, doskonałego, chrupiącego ciasta i niezmiennej dbałości o wysoką jakość każdego wypieku. Zapraszamy na pizzę na miejscu i na wynos z odbiorem osobistym lub bezpieczną dostawą!
            </p>

            <div className="flex items-center gap-2 text-xs text-stone-400">
              <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
              <span>4.9 / 5.0 (na podstawie ponad 800 opinii zadowolonych gości!)</span>
            </div>
          </div>

          {/* Col 2: Navigation Links (md:col-span-3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-stone-300">Nawigacja</h4>
            <div className="flex flex-col gap-2.5 text-xs sm:text-sm text-stone-400">
              <button 
                onClick={() => onScrollToSection('menu')} 
                className="hover:text-red-500 transition-colors text-left w-fit cursor-pointer"
              >
                Pyszne Menu
              </button>
              <button 
                onClick={() => onScrollToSection('composer')} 
                className="hover:text-red-500 transition-colors text-left w-fit cursor-pointer"
              >
                Kreator Pizzy Własnej
              </button>
              <button 
                onClick={() => onScrollToSection('reviews')} 
                className="hover:text-red-500 transition-colors text-left w-fit cursor-pointer"
              >
                Opinie Gości
              </button>
              <button 
                onClick={() => onScrollToSection('gallery')} 
                className="hover:text-red-500 transition-colors text-left w-fit cursor-pointer"
              >
                Domowa Galeria
              </button>
              <button 
                onClick={() => onScrollToSection('about')} 
                className="hover:text-red-500 transition-colors text-left w-fit cursor-pointer"
              >
                Nasza Historia & Kontakt
              </button>
            </div>
          </div>

          {/* Col 3: Social & Slogans (md:col-span-3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-stone-300">Social Media</h4>
            <p className="text-stone-400 text-xs leading-relaxed font-light">
              Obserwuj nas na bieżąco! Pokazujemy tam kulisy przygotowania ciasta, świeże dostawy warzyw i limitowane kompozycje tygodnia.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2 bg-stone-800 hover:bg-red-600 rounded-xl text-stone-300 hover:text-white transition-all shadow-md"
                aria-label="Facebook"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2 bg-stone-800 hover:bg-red-600 rounded-xl text-stone-300 hover:text-white transition-all shadow-md"
                aria-label="Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom copyright line */}
      <div className="border-t border-stone-800/80 bg-stone-950 py-6 text-center text-xs text-stone-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© {currentYear} Grande Pizza Kraków. Wszelkie prawa zastrzeżone.</p>
          <p className="flex items-center gap-1">
            Ulepione z pasją i sercem <Heart className="h-3 w-3 text-red-600 fill-red-600" /> dla naszych niesamowitych gości.
          </p>
        </div>
      </div>

    </footer>
  );
}
