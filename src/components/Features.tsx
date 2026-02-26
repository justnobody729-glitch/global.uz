import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Target, Award, Clock } from 'lucide-react';

const features = [
  {
    title: "Sifatli Ta'lim",
    description: "Germaniya standartlari asosida tuzilgan o'quv dasturlari.",
    icon: BookOpen,
  },
  {
    title: "Natijaga Yo'naltirilgan",
    description: "Har bir o'quvchining maqsadiga erishishi biz uchun ustuvor.",
    icon: Target,
  },
  {
    title: "Xalqaro Sertifikat",
    description: "Goethe, Telc va TestDaF imtihonlariga tayyorlov kurslari.",
    icon: Award,
  },
  {
    title: "Moslashuvchan Vaqt",
    description: "Ertalabki, kunduzgi va kechki guruhlar mavjud.",
    icon: Clock,
  },
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-3">Nega aynan biz?</h2>
          <p className="text-4xl font-bold text-slate-900">Bizning Afzalliklarimiz</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red mb-6 group-hover:bg-brand-red group-hover:text-white transition-colors">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
