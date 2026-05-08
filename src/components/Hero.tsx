import { motion } from 'motion/react';
import { translations, Language } from '../i18n/translations';
import { ArrowRight, Star, ShieldCheck, Heart } from 'lucide-react';

export default function Hero({ lang }: { lang: Language }) {
  const t = translations[lang];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image / Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1589733429478-c44993d07ec7?q=80&w=2072&auto=format&fit=crop" 
          alt="Honey Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-earth-900/80 via-earth-900/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-earth-900/60 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/20 backdrop-blur-md border border-gold-500/30 text-gold-200 text-xs font-bold tracking-widest uppercase mb-8"
          >
            <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
            100% Halal & Organic
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-[1.1] mb-6">
            {t.heroTitle.split(',').map((part, i) => (
              <span key={i} className="block">
                {part}{i === 0 ? ',' : ''}
              </span>
            ))}
          </h1>

          <p className="text-lg md:text-xl text-earth-100/90 font-medium leading-relaxed mb-10 max-w-xl">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gold-500 text-white font-bold flex items-center justify-center gap-2 shadow-xl shadow-gold-500/30 transition-all hover:bg-gold-600"
            >
              {t.buyNow}
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold transition-all hover:bg-white/20"
            >
              {t.orderNow}
            </motion.button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 pt-12 border-t border-white/10">
            <div className="flex flex-col gap-1">
              <ShieldCheck className="w-6 h-6 text-gold-400 mb-2" />
              <span className="text-white font-bold text-lg">Trust</span>
              <span className="text-white/60 text-xs">Laboratoriya tahlili</span>
            </div>
            <div className="flex flex-col gap-1">
              <Heart className="w-6 h-6 text-gold-400 mb-2" />
              <span className="text-white font-bold text-lg">Health</span>
              <span className="text-white/60 text-xs">Tabiiy shifo</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="w-6 h-6 rounded-full border-2 border-gold-400 border-t-transparent animate-spin mb-2" />
              <span className="text-white font-bold text-lg">Delivery</span>
              <span className="text-white/60 text-xs">Tezkor yetkazish</span>
            </div>
          </div>
        </motion.div>

        {/* Featured Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
          className="hidden lg:flex justify-center"
        >
          <div className="relative w-[500px] h-[500px] rounded-[60px] overflow-hidden shadow-2xl shadow-black/50 rotate-3 transform hover:rotate-0 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=2071&auto=format&fit=crop" 
              alt="Premium Honey Jar"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gold-900/40 to-transparent" />
            
            {/* Floating Card */}
            <div className="absolute bottom-6 left-6 right-6 p-6 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-gold-500 flex items-center justify-center">
                  <Star className="text-white fill-white w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Ash Shifa Sidr</h4>
                  <p className="text-white/70 text-xs tracking-wide uppercase">Limited Edition • 2024 Harvest</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Islamic Decorative Element */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-gold-500">
          <path d="M100 0C100 55.2285 55.2285 100 0 100C55.2285 100 100 144.772 100 200C100 144.772 144.772 100 200 100C144.772 100 100 55.2285 100 0Z" />
        </svg>
      </div>
    </section>
  );
}
