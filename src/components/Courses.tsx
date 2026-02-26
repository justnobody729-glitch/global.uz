import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const courses = [
  {
    level: "A1 - Boshlang'ich",
    duration: "3 oy",
    price: "600,000 so'm",
    features: ["Alifbo va asosiy iboralar", "Kundalik muloqot", "Haftada 3 kun dars"],
    popular: false,
  },
  {
    level: "A2 - Davom ettiruvchi",
    duration: "3 oy",
    price: "700,000 so'm",
    features: ["Murakkab grammatika", "Matnlar bilan ishlash", "Haftada 3 kun dars"],
    popular: true,
  },
  {
    level: "B1 - Mustaqil",
    duration: "4 oy",
    price: "850,000 so'm",
    features: ["Erkin so'zlashuv", "Sertifikatga tayyorgarlik", "Haftada 3 kun dars"],
    popular: false,
  },
];

export const Courses: React.FC = () => {
  return (
    <section id="courses" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-3">O'quv dasturlari</h2>
          <p className="text-4xl font-bold text-slate-900">Bizning Kurslarimiz</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`relative p-8 rounded-3xl border ${course.popular ? 'border-brand-red shadow-2xl scale-105 z-10 bg-white' : 'border-slate-200 bg-white shadow-lg'}`}
            >
              {course.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-red text-white px-4 py-1 rounded-full text-sm font-bold">
                  Eng ommabop
                </div>
              )}
              <h3 className="text-2xl font-bold text-slate-900 mb-6">{course.level}</h3>
              
              <ul className="space-y-4 mb-8">
                {course.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle2 className="text-brand-red" size={18} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-all ${course.popular ? 'bg-brand-red text-white hover:bg-brand-red-dark' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>
                Ro'yxatdan o'tish
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
