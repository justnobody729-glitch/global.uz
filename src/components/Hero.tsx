import React from 'react';
import { motion } from 'motion/react';
import { Logo } from './Logo';
import { ArrowRight, Globe, GraduationCap, Users } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-brand-pattern opacity-100 -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center lg:text-left lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
              Nemis Tili Bilan <br />
              <span className="text-white/80 italic">Dunyoni Zabt Et</span>
            </h1>
            <p className="text-xl text-white/90 mb-10 max-w-xl mx-auto lg:mx-0">
              Global Weg Zur Welt — nemis tilini o'rganishdagi eng ishonchli hamrohingiz. 
              Biz bilan A1 dan C1 gacha bo'lgan yo'lni oson bosib o'ting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#contact-form" className="bg-white text-brand-red px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl flex items-center justify-center gap-2">
                Kursga yozilish <ArrowRight size={20} />
              </a>
              <a href="#features" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors inline-flex items-center justify-center">
                Batafsil ma'lumot
              </a>
            </div>
            
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-white/80">
              <div className="flex items-center gap-2">
                <Users size={20} />
                <span className="font-medium">2000+ O'quvchilar</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap size={20} />
                <span className="font-medium">Sertifikatlangan Ustozlar</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white/20 aspect-[3/4] max-h-[700px] mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1523287562758-66c7fc58967f?auto=format&fit=crop&q=80&w=1200" 
                alt="Global Weg Zur Welt Students Success" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-red/10 to-transparent"></div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-red-dark/30 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
