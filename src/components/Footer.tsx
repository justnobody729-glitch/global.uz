import React from 'react';
import { Logo } from './Logo';
import { Facebook, Instagram, Send, Phone, MapPin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Global Weg Zur Welt</h3>
            <p className="text-slate-400 leading-relaxed">
              Global Weg Zur Welt — biz bilan nemis tili oson va qiziqarli. 
              Kelajagingizni biz bilan quring.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Tezkor Linklar</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Asosiy</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">Kurslar</a></li>
              <li><a href="#contact-form" className="hover:text-white transition-colors">Bog'lanish</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Kurslarimiz</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">A1 - Boshlang'ich</a></li>
              <li><a href="#" className="hover:text-white transition-colors">A2 - Davom ettiruvchi</a></li>
              <li><a href="#" className="hover:text-white transition-colors">B1 - Mustaqil</a></li>
              <li><a href="#" className="hover:text-white transition-colors">B2 - Tajribali</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Bog'lanish</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-3">
                <Phone className="text-brand-red shrink-0" size={20} />
                <span>+998 90 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Send className="text-brand-red shrink-0" size={20} />
                <span>@global_german_admin</span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="text-brand-red shrink-0" size={20} />
                <a href="https://instagram.com/global_sprachzentrum" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">@global_sprachzentrum</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-slate-500 text-sm space-y-4">
          <p>© {new Date().getFullYear()} Global Weg Zur Welt. Barcha huquqlar himoyalangan.</p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-xs opacity-60">
            <span>Ishlab chiquvchi: <span className="text-white font-medium">Botirov Muhammadali</span></span>
            <div className="flex items-center gap-4">
              <a href="tel:+998774146908" className="hover:text-white transition-colors flex items-center gap-1">
                <Phone size={12} /> +998 (77) 414-69-08
              </a>
              <a href="https://t.me/devloper_muhammadali" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
                <Send size={12} /> @devloper_muhammadali
              </a>
              <a href="https://www.instagram.com/webflow.coder1/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
                <Instagram size={12} /> Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
