'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Phone, MessageCircle, Newspaper, PhoneCall } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface BottomNavProps { activeTab: string; onTabChange: (tab: string) => void; }

const tabs = [
  { id: 'tiktok', label: 'TikTok', icon: Music, color: 'from-pink-500 to-rose-500' },
  { id: 'telefono', label: 'Telefono', icon: Phone, color: 'from-green-500 to-emerald-600' },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, color: 'from-green-400 to-green-600' },
  { id: 'noticias', label: 'Noticias', icon: Newspaper, color: 'from-blue-400 to-cyan-500' },
];
const phoneNumbers = [{ label: 'Oficina', number: '+591 77270075' }, { label: 'Alternativo', number: '+591 62291000' }];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const [showPhoneDialog, setShowPhoneDialog] = useState(false);
  const handleTabClick = (tab: (typeof tabs)[0]) => {
    switch (tab.id) {
      case 'tiktok': window.open('https://www.tiktok.com/@zulaynayelcuraca', '_blank'); break;
      case 'telefono': setShowPhoneDialog(true); break;
      case 'whatsapp': window.open('https://wa.me/59177270075', '_blank'); break;
      case 'noticias': window.open('https://hanskapotify.wixsite.com/ztvlive', '_blank'); break;
    }
    onTabChange(tab.id);
  };
  return (
    <>
      <motion.nav initial={{ y: 80 }} animate={{ y: 0 }} transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }} className="fixed bottom-0 left-0 right-0 z-30 safe-bottom" style={{ background: 'linear-gradient(0deg, rgba(45,10,78,0.98) 0%, rgba(45,10,78,0.9) 70%, transparent 100%)' }}>
        <div className="flex items-center justify-around px-2 pt-3 pb-2">
          {tabs.map((tab) => { const Icon = tab.icon; const isActive = activeTab === tab.id; return (
            <button key={tab.id} onClick={() => handleTabClick(tab)} className="flex flex-col items-center gap-1 min-w-[64px] py-1.5 px-2 rounded-2xl active:scale-95 transition-transform duration-150">
              <motion.div whileTap={{ scale: 0.85 }} className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-gradient-to-br ' + tab.color + ' shadow-lg' : 'bg-white/[0.08]'}`}>
                <Icon className={`w-[20px] h-[20px] ${isActive ? 'text-white' : 'text-white/70'}`} />
                {isActive && <motion.div layoutId="tab-indicator" className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-white" transition={{ type: 'spring', stiffness: 500, damping: 30 }} />}
              </motion.div>
              <span className={`text-[10px] font-medium transition-colors duration-200 ${isActive ? 'text-white' : 'text-white/50'}`}>{tab.label}</span>
            </button>
          ); })}
        </div>
      </motion.nav>
      <Dialog open={showPhoneDialog} onOpenChange={setShowPhoneDialog}>
        <DialogContent className="bg-[#1A0533] border-purple-500/20 text-white max-w-[320px] mx-auto rounded-2xl">
          <DialogHeader><DialogTitle className="text-center text-purple-200">Llamar Ahora</DialogTitle></DialogHeader>
          <div className="space-y-3 mt-2">
            {phoneNumbers.map((phone) => (
              <a key={phone.number} href={`tel:${phone.number.replace(/\s/g, '')}`} className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.05] active:bg-white/10 transition-colors">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shrink-0"><PhoneCall className="w-5 h-5 text-white" /></div>
                <div className="min-w-0"><p className="text-purple-300/70 text-xs">{phone.label}</p><p className="text-white font-semibold text-[15px]">{phone.number}</p></div>
              </a>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
