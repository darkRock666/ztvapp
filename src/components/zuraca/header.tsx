'use client';
import { motion } from 'framer-motion';
import { Menu, Share2, Bell, Power } from 'lucide-react';

interface HeaderProps { onMenuToggle: () => void; }

export default function Header({ onMenuToggle }: HeaderProps) {
  const handleShare = async () => { if (navigator.share) { try { await navigator.share({ title: 'Zuraca TV - En Vivo', text: 'Mira Zuraca TV en vivo!', url: window.location.href }); } catch {} } else { try { await navigator.clipboard.writeText(window.location.href); } catch {} } };
  return (
    <motion.header initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4, ease: 'easeOut' }} className="relative z-30 safe-top" style={{ background: 'linear-gradient(180deg, rgba(45,10,78,0.95) 0%, rgba(45,10,78,0.8) 70%, transparent 100%)' }}>
      <div className="flex items-center justify-between px-4 py-3">
        <button onClick={onMenuToggle} className="w-10 h-10 rounded-xl bg-white/[0.08] flex items-center justify-center active:bg-white/20 transition-all duration-150 -ml-1"><Menu className="w-5 h-5 text-white" /></button>
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2"><img src="/logo.png" alt="Zuraca TV" className="h-8 w-auto object-contain" /></div>
        <div className="flex items-center gap-2 -mr-1">
          <button onClick={handleShare} className="w-10 h-10 rounded-xl bg-white/[0.08] flex items-center justify-center active:bg-white/20 transition-all duration-150"><Share2 className="w-[18px] h-[18px] text-white" /></button>
          <button onClick={() => window.open('https://hanskapotify.wixsite.com/ztvlive', '_blank')} className="w-10 h-10 rounded-xl bg-white/[0.08] flex items-center justify-center active:bg-white/20 transition-all duration-150"><Bell className="w-[18px] h-[18px] text-white" /></button>
          <button className="w-10 h-10 rounded-xl bg-white/[0.08] flex items-center justify-center active:bg-white/20 transition-all duration-150"><Power className="w-[18px] h-[18px] text-white" /></button>
        </div>
      </div>
    </motion.header>
  );
}
