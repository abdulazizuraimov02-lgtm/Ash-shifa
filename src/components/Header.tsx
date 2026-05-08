import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Menu, X, ChevronDown, Globe, MessageCircle, Send } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Language, translations } from '../i18n/translations';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  cartCount: number;
  onCartClick: () => void;
}

export default function Header({ lang, setLang, cartCount, onCartClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = translations[lang];

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'uz', label: 'Oʻzbek', flag: '🇺🇿' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
  ];

  const currentLang = languages.find(l => l.code === lang);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 px-6 md:px-12 flex items-center justify-between",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
      )}
    >
      {/* Logo */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center shadow-lg shadow-gold-500/20">
          <span className="text-white font-display font-bold text-xl">A</span>
        </div>
        <div className="flex flex-col">
          <span className={cn("font-display font-bold text-xl leading-none", isScrolled ? "text-earth-900" : "text-white")}>
            ASH SHIFA
          </span>
          <span className={cn("text-[10px] tracking-[0.2em] uppercase font-medium", isScrolled ? "text-gold-600" : "text-gold-200")}>
            Premium Honey
          </span>
        </div>
      </motion.div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center gap-8">
        {[
          { id: 'shop', label: t.shop },
          { id: 'about', label: t.aboutUs },
          { id: 'benefits', label: t.honeyBenefits },
          { id: 'contact', label: t.contactUs },
        ].map((item) => (
          <a 
            key={item.id} 
            href={`#${item.id}`}
            className={cn(
              "text-sm font-medium tracking-wide transition-colors hover:text-gold-500",
              isScrolled ? "text-earth-700" : "text-white/90"
            )}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Language Selector */}
        <div className="relative">
          <button 
            onClick={() => setIsLangOpen(!isLangOpen)}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-xs font-semibold",
              isScrolled 
                ? "border-earth-200 text-earth-700 bg-white" 
                : "border-white/20 text-white bg-white/10 backdrop-blur-sm"
            )}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{currentLang?.code.toUpperCase()}</span>
            <ChevronDown className={cn("w-3 h-3 transition-transform", isLangOpen && "rotate-180")} />
          </button>

          <AnimatePresence>
            {isLangOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full right-0 mt-2 w-32 bg-white rounded-xl shadow-xl border border-earth-100 overflow-hidden"
              >
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setIsLangOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-2.5 text-xs font-medium hover:bg-gold-50 transition-colors",
                      lang === l.code ? "text-gold-600 bg-gold-50/50" : "text-earth-700"
                    )}
                  >
                    <span>{l.label}</span>
                    <span>{l.flag}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Cart */}
        <button 
          onClick={onCartClick}
          className={cn(
            "relative p-2 rounded-full transition-all",
            isScrolled ? "bg-gold-50 text-gold-600" : "bg-white/10 text-white backdrop-blur-sm"
          )}
        >
          <ShoppingCart className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className={cn(
            "lg:hidden p-2 rounded-full",
            isScrolled ? "text-earth-900" : "text-white"
          )}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-earth-900/40 backdrop-blur-sm z-[60]"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white z-[70] p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <span className="font-display font-bold text-xl">ASH SHIFA</span>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6 text-earth-400" />
                </button>
              </div>

              <nav className="flex flex-col gap-6">
                {[
                  { id: 'shop', label: t.shop },
                  { id: 'about', label: t.aboutUs },
                  { id: 'benefits', label: t.honeyBenefits },
                  { id: 'contact', label: t.contactUs },
                ].map((item) => (
                  <a 
                    key={item.id} 
                    href={`#${item.id}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-display font-medium text-earth-800 hover:text-gold-500 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-auto pt-8 border-top border-earth-100 flex flex-col gap-4">
                <button className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#0088cc] text-white font-semibold">
                  <Send className="w-5 h-5" />
                  Telegram
                </button>
                <button className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#25D366] text-white font-semibold">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
