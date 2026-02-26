import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Courses } from './components/Courses';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen selection:bg-brand-red selection:text-white">
      {/* Progress bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-brand-red z-[100] origin-left" 
        style={{ scaleX }} 
      />
      
      <Navbar />
      
      <main>
        <Hero />
        <Features />

        <Courses />

        {/* Testimonials */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-3">O'quvchilar fikri</h2>
              <p className="text-4xl font-bold text-slate-900">Muvaffaqiyat Hikoyalari</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Azizbek", level: "B2", text: "Global Weg Zur Welt markazida 6 oy o'qib, TestDaF imtihonidan 16 ball oldim. Ustozlarga rahmat!", img: "https://i.pravatar.cc/150?u=aziz" },
                { name: "Madina", level: "A2", text: "Darslar juda qiziqarli o'tiladi. Grammatika oson tushuntiriladi. Hammaga tavsiya qilaman.", img: "https://i.pravatar.cc/150?u=madina" },
                { name: "Javohir", level: "C1", text: "Germaniyada o'qish orzuim edi. Bu markaz yordamida tilni o'rgandim va hozirda Berlindaman.", img: "https://i.pravatar.cc/150?u=javohir" }
              ].map((t, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full" />
                    <div>
                      <h4 className="font-bold text-slate-900">{t.name}</h4>
                      <p className="text-brand-red text-xs font-bold uppercase tracking-wider">{t.level} daraja</p>
                    </div>
                  </div>
                  <p className="text-slate-600 italic">"{t.text}"</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <ContactForm />

        {/* Newsletter / CTA */}
        <section className="py-20 bg-brand-red">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Hali ham ikkilanyapsizmi?</h2>
            <p className="text-white/80 text-lg mb-10">
              Birinchi darsimizga mutlaqo bepul qatnashing va o'z bilimingizni sinab ko'ring.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input 
                type="text" 
                placeholder="Telefon raqamingiz" 
                className="px-6 py-4 rounded-full bg-white text-slate-900 focus:outline-none focus:ring-4 focus:ring-white/20 w-full sm:w-80"
              />
              <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-colors shadow-xl">
                Bepul darsga yozilish
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
