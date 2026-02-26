import React from 'react';
import { motion } from 'motion/react';
import { Logo } from './Logo';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-red shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <Logo light className="h-12" />
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#" className="text-white hover:text-white/80 font-medium transition-colors">Asosiy</a>
              <a href="#courses" className="text-white hover:text-white/80 font-medium transition-colors">Kurslar</a>
              <a href="#contact-form" className="bg-white text-brand-red px-6 py-2 rounded-full font-semibold hover:bg-slate-50 transition-all shadow-md">Bog'lanish</a>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-brand-red border-t border-white/10 px-4 pt-2 pb-6 space-y-2"
        >
          <a href="#" className="block px-3 py-2 text-white font-medium">Asosiy</a>
          <a href="#courses" className="block px-3 py-2 text-white font-medium">Kurslar</a>
          <a href="#contact-form" className="block px-3 py-2 bg-white text-brand-red rounded-lg font-semibold text-center">Bog'lanish</a>
        </motion.div>
      )}
    </nav>
  );
};
