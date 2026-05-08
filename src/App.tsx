import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import { Language, translations } from './i18n/translations';
import { PRODUCTS, Product } from './data/products';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, MessageCircle, Send } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('uz');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<{ product: Product; quantity: number }[]>([]);

  const t = translations[lang];

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.product.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-earth-50 islamic-pattern">
      <Header 
        lang={lang} 
        setLang={setLang} 
        cartCount={cartCount} 
        onCartClick={() => setCartOpen(true)} 
      />

      <main>
        <Hero lang={lang} />

        {/* Featured Products */}
        <section id="shop" className="py-24 px-6 container mx-auto">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-display font-bold text-earth-900 mb-4"
            >
              {t.featuredProducts}
            </motion.h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="group bg-white rounded-[32px] overflow-hidden border border-earth-100 shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-earth-50">
                  <img 
                    src={`https://images.unsplash.com/photo-1589733429478-c44993d07ec7?auto=format&fit=crop&q=80&w=800`}
                    alt={product.name[lang]}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gold-600 shadow-sm">
                    {product.weight}
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-xs font-bold tracking-[0.2em] text-gold-500 uppercase mb-2 block">
                    {product.category}
                  </span>
                  <h3 className="text-2xl font-display font-bold text-earth-900 mb-3">
                    {product.name[lang]}
                  </h3>
                  <p className="text-earth-500 text-sm mb-6 leading-relaxed">
                    {product.description[lang]}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-earth-50">
                    <span className="text-2xl font-display font-bold text-gold-600">
                      ${product.price.toFixed(2)}
                    </span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="p-3 bg-gold-500 text-white rounded-2xl shadow-lg shadow-gold-500/20 hover:bg-gold-600 transition-colors"
                    >
                      <ShoppingBag className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-white">
          <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square rounded-[60px] overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&q=80&w=1000" 
                  alt="Traditional Honey"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold-100 rounded-full blur-3xl opacity-60 z-0" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gold-500/20 rounded-full blur-3xl opacity-60 z-0" />
              
              <div className="absolute top-10 right-10 z-20 bg-white/90 backdrop-blur-lg p-6 rounded-3xl shadow-xl border border-gold-100">
                <div className="text-3xl font-bold text-gold-500">100%</div>
                <div className="text-xs font-bold text-earth-600 tracking-wider">NATURAL & HALAL</div>
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-gold-500 font-bold uppercase tracking-widest text-sm mb-4">
                ASH SHIFA PHILOSOPHY
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-900 mb-8 leading-[1.2]">
                {t.heroTitle}
              </h2>
              <div className="space-y-6 text-earth-600 leading-relaxed text-lg">
                <p>
                  Ash Shifa - bu shunchaki brend emas, bu asrlar davomida sinalgan shifo an'analarini zamonaviy hayotga qaytarishdir. 
                  Biz har bir tomchi asalda Sunnatga muvofiq halollik va poklikka intilamiz.
                </p>
                <p>
                  Bizning maqsadimiz — har bir oilaning dasturxoniga tabiatning eng sof ne'matini, qalbga orom beruvchi va vujudni sog'lomlashtiruvchi mahsulotni yetkazish.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 mt-12">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-gold-50 flex items-center justify-center">
                    <Plus className="text-gold-500" />
                  </div>
                  <span className="font-bold text-earth-800">Yuqori sifat</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-gold-50 flex items-center justify-center">
                    <Plus className="text-gold-500" />
                  </div>
                  <span className="font-bold text-earth-800">Halol sertifikat</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits & Sunnah Section */}
        <section id="benefits" className="py-24 bg-earth-100/50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-900 mb-4">{t.sunnahSection}</h2>
              <p className="text-earth-500 max-w-2xl mx-auto">
                "Unda odamlar uchun shifo bordir." (Nahl surasi, 69-oyat)
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Immunitet', desc: 'Organizmni turli infeksiyalardan himoya qiladi.' },
                { title: 'Hazm qilish', desc: 'Oshqozon-ichak trakti faoliyatini yaxshilaydi.' },
                { title: 'Quvvat', desc: 'Tabiiy glyukoza orqali vujudga kuch-quvvat beradi.' },
                { title: 'Antioksidant', desc: 'Hujayralarni qarishdan va zararli moddalardan asraydi.' }
              ].map((benefit, i) => (
                <div key={i} className="p-8 bg-white rounded-3xl border border-earth-100 shadow-sm hover:shadow-md transition-all">
                  <div className="h-14 w-14 rounded-2xl bg-gold-100 flex items-center justify-center mb-6 text-2xl">🍯</div>
                  <h3 className="text-xl font-bold text-earth-900 mb-3">{benefit.title}</h3>
                  <p className="text-earth-500 text-sm">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-earth-900 text-white py-20 px-6">
        <div className="container mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-16">
          <div className="col-span-full lg:col-span-1">
            <span className="font-display font-bold text-3xl mb-6 block">ASH SHIFA</span>
            <p className="text-white/60 leading-relaxed mb-8">
              Sizga shifo va salomatlik ulashish bizning sharafimiz. Tabiatning eng sof ne'matlari — Ash Shifa bilan uyda.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 transition-colors">
                <Send className="w-5 h-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-white">{t.shop}</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-gold-400 transition-colors">Yalpi mahsulotlar</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Premium to'plamlar</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">So'nggi hosil</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white">{t.aboutUs}</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-gold-400 transition-colors">Biz haqimizda</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Sertifikatlar</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Bog'lanish</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white">Contact</h4>
            <ul className="space-y-4 text-white/60">
              <li>Toshkent, Shayxontohur tumani</li>
              <li>+998 (90) 000-00-00</li>
              <li>info@ashshifa.com</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© 2024 Ash Shifa. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-8">
            <a href="#">Xavfsizlik siyosati</a>
            <a href="#">Ommaviy oferta</a>
          </div>
        </div>
      </footer>

      {/* Cart Drawer Overlay */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-earth-900/60 backdrop-blur-sm z-[100]"
              onClick={() => setCartOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[110] shadow-2xl flex flex-col"
            >
              <div className="p-8 border-b border-earth-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gold-50 text-gold-600 rounded-xl">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-display font-bold text-earth-900">{t.cart} ({cartCount})</h2>
                </div>
                <button onClick={() => setCartOpen(false)} className="p-2 hover:bg-earth-50 rounded-full transition-colors">
                  <X className="w-6 h-6 text-earth-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-earth-400 gap-4">
                    <ShoppingBag className="w-16 h-16 opacity-20" />
                    <p className="font-medium">Savatda mahsulotlar yo'q</p>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.product.id} className="flex gap-4">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden bg-earth-50 shrink-0">
                        <img 
                          src={`https://images.unsplash.com/photo-1589733429478-c44993d07ec7?auto=format&fit=crop&q=80&w=200`} 
                          alt={item.product.name[lang]} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-earth-900 mb-1">{item.product.name[lang]}</h4>
                        <p className="text-xs text-earth-500 mb-3">{item.product.weight}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 bg-earth-50 rounded-xl p-1">
                            <button 
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow-sm text-earth-600 hover:text-gold-600"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow-sm text-earth-600 hover:text-gold-600"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-bold text-gold-600">${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => updateQuantity(item.product.id, -item.quantity)}
                        className="text-earth-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="p-8 border-t border-earth-100 space-y-6">
                  <div className="flex items-center justify-between text-xl font-display font-bold">
                    <span className="text-earth-500">{t.total}</span>
                    <span className="text-gold-600">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button className="w-full py-5 rounded-[24px] bg-gold-500 text-white font-bold flex items-center justify-center gap-3 shadow-xl shadow-gold-500/20 hover:bg-gold-600 transition-all uppercase tracking-widest text-sm">
                    {t.checkout}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Sticky Quick Order / Help Buttons */}
      <div className="fixed bottom-8 right-8 z-[90] flex flex-col gap-4">
        <motion.a
          href="https://t.me/your_telegram"
          whileHover={{ scale: 1.1, x: -5 }}
          className="h-14 w-14 rounded-full bg-[#0088cc] text-white flex items-center justify-center shadow-2xl"
        >
          <Send className="w-6 h-6" />
        </motion.a>
        <motion.a
          href="https://wa.me/your_whatsapp"
          whileHover={{ scale: 1.1, x: -5 }}
          className="h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl"
        >
          <MessageCircle className="w-6 h-6" />
        </motion.a>
      </div>
    </div>
  );
}
