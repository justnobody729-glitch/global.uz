import React from 'react';
import { motion } from 'motion/react';
import { Send, User, Phone, GraduationCap } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    alert("Ma'lumotlaringiz qabul qilindi! Tez orada siz bilan bog'lanamiz.");
  };

  return (
    <section id="contact-form" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-12 lg:mb-0"
          >
            <h2 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-3">Biz bilan bog'laning</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6">Bepul Konsultatsiya Uchun Ro'yxatdan O'ting</h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Nemis tilini o'rganishni boshlamoqchimisiz? Ma'lumotlaringizni qoldiring va bizning mutaxassislarimiz sizga eng mos kursni tanlashda yordam berishadi.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Telefon</p>
                  <p className="text-lg font-bold text-slate-900">+998 90 123 45 67</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red">
                  <Send size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Telegram</p>
                  <p className="text-lg font-bold text-slate-900">@global_german_admin</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-200 shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                  <User size={16} className="text-brand-red" /> Ism va Familiya
                </label>
                <input
                  required
                  type="text"
                  placeholder="Masalan: Ali Valiyev"
                  className="w-full px-5 py-4 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                  <Phone size={16} className="text-brand-red" /> Telefon Raqami
                </label>
                <input
                  required
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  className="w-full px-5 py-4 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                  <GraduationCap size={16} className="text-brand-red" /> Nemis Tili Darajangiz
                </label>
                <select
                  required
                  className="w-full px-5 py-4 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all appearance-none cursor-pointer"
                >
                  <option value="">Darajani tanlang</option>
                  <option value="none">Boshlang'ich (Bilimim yo'q)</option>
                  <option value="a1">A1 - Boshlang'ich</option>
                  <option value="a2">A2 - Davom ettiruvchi</option>
                  <option value="b1">B1 - Mustaqil</option>
                  <option value="b2">B2 - Tajribali</option>
                  <option value="c1">C1 - Professional</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-red text-white py-5 rounded-xl font-bold text-lg hover:bg-brand-red-dark transition-all shadow-lg hover:shadow-brand-red/20 flex items-center justify-center gap-2"
              >
                Yuborish <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
