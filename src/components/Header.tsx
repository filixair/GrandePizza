import React from 'react';
import { Menu as MenuIcon, X, Pizza, Phone } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onScrollToSection: (sectionId: string) => void;
}

export default function Header({ activeSection, onScrollToSection }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { id: 'menu', label: 'Pyszne Menu' },
    { id: 'composer', label: 'Kreator Pizzy' },
    { id: 'reviews', label: 'Opinie Gości' },
    { id: 'gallery', label: 'Galeria' },
    { id: 'about', label: 'O Nas & Kontakt' },
  ];

  const handleLinkClick = (id: string) => {
    onScrollToSection(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header id="header-nav" className="sticky top-0 z-50 bg-[#faf7f2]/95 backdrop-blur-md border-b border-amber-900/10 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <button 
            id="logo-btn"
            onClick={() => handleLinkClick('hero')} 
            className="flex items-center gap-2.5 focus:outline-none group text-left"
          >
            <div className="bg-amber-800 text-amber-50 p-2.5 rounded-2xl shadow-md shadow-amber-900/10 group-hover:bg-red-700 transition-all group-hover:rotate-6 duration-300">
              <Pizza className="h-6 w-6" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-stone-900 block leading-none">
                GRANDE <span className="text-red-600">PIZZA</span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-800 block mt-0.5 font-medium">
                rodzinny, domowy smak
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" id="desktop-nav">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                  activeSection === link.id
                    ? 'bg-amber-100/60 text-amber-950 font-semibold border border-amber-200/50 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Phone Call Button */}
          <div className="flex items-center gap-3">
            <a
              id="header-phone-btn"
              href="tel:+48123456789"
              className="flex items-center gap-2 bg-red-600 text-white px-3.5 py-2 sm:px-4.5 sm:py-2.5 rounded-2xl shadow-md hover:bg-red-700 hover:shadow-lg transition-all duration-300 active:scale-95 group relative border border-red-500 cursor-pointer"
            >
              <div className="relative flex items-center justify-center">
                <Phone className="h-4 w-4 shrink-0 animate-pulse text-white" />
                <span className="absolute -top-1 -right-1 bg-emerald-400 h-2 w-2 rounded-full border border-red-600"></span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-mono uppercase tracking-wider text-red-100 leading-none">Zadzwoń i zamów</span>
                <span className="text-xs sm:text-sm font-bold font-mono tracking-tight text-white leading-tight">
                  +48 123 456 789
                </span>
              </div>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-[#faf7f2] px-4 py-4 space-y-2 shadow-inner" id="mobile-nav-drawer">
          {navLinks.map((link) => (
            <button
              key={link.id}
              id={`mobile-nav-link-${link.id}`}
              onClick={() => handleLinkClick(link.id)}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                activeSection === link.id
                  ? 'bg-amber-100/60 text-amber-900 font-semibold'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/50'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
