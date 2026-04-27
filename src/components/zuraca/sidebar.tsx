'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Tv, Globe, MapPin, Headphones, ShieldCheck, Radio } from 'lucide-react';

const FacebookIcon = () => (
  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

interface SidebarProps { isOpen: boolean; onClose: () => void; }

const menuItems = [
  { label: 'TV En Vivo', icon: Tv, href: '#', action: 'live' },
  { label: 'Sitio Web', icon: Globe, href: 'https://hanskapotify.wixsite.com/ztvlive', action: 'link' },
  { label: 'Facebook', customIcon: true, href: 'https://www.facebook.com/zuracatvhd', action: 'link' },
  { label: 'Direccion La Paz', icon: MapPin, href: 'https://maps.app.goo.gl/Y2BJgyZedBnP1ykH7', action: 'link' },
  { label: 'Direccion Santa Cruz', icon: MapPin, href: 'https://maps.app.goo.gl/X3UjJxsAV1gRcX32A', action: 'link' },
  { label: 'Zulayna y El Curaca Blanco', icon: Headphones, href: 'https://beacons.ai/zulaynayelcuracablanco', action: 'link' },
  { label: 'Politica de Privacidad', icon: ShieldCheck, href: 'https://hanskapotify.wixsite.com/ztvlive/about-4', action: 'link' },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const handleItemClick = (item: (typeof menuItems)[0]) => { if (item.action === 'live') { onClose(); return; } window.open(item.href, '_blank', 'noopener'); onClose(); };
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 bg-black/60 z-40" onClick={onClose} />
          <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25, stiffness: 300 }} className="fixed left-0 top-0 bottom-0 w-[80%] max-w-[320px] z-50 safe-top" style={{ background: 'linear-gradient(180deg, #2D0A4E 0%, #1A0533 100%)' }}>
            <div className="flex items-center justify-between p-5 pb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center"><Radio className="w-5 h-5 text-purple-300" /></div>
                <div><h2 className="text-white font-bold text-lg leading-tight">Zuraca TV</h2><p className="text-purple-300/70 text-xs">Menu Principal</p></div>
              </div>
              <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20 transition-colors"><X className="w-4 h-4 text-white" /></button>
            </div>
            <div className="mx-5 my-3 h-px bg-gradient-to-r from-transparent via-purple-400/30 to-transparent" />
            <nav className="sidebar-scroll overflow-y-auto px-3 py-1" style={{ maxHeight: 'calc(100vh - 140px)' }}>
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.button key={item.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05, duration: 0.2 }} onClick={() => handleItemClick(item)} className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-left active:bg-white/10 transition-all duration-150 group">
                    <div className="w-9 h-9 rounded-lg bg-white/[0.07] flex items-center justify-center group-active:bg-white/15 transition-colors shrink-0 text-purple-200">
                      {item.customIcon ? <FacebookIcon /> : Icon && <Icon className="w-[18px] h-[18px]" />}
                    </div>
                    <span className="text-white/90 text-[15px] font-medium">{item.label}</span>
                    {item.action === 'link' && <svg className="w-4 h-4 text-purple-400/50 ml-auto shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>}
                    {item.action === 'live' && <span className="ml-auto flex items-center gap-1.5 shrink-0"><span className="w-2 h-2 rounded-full bg-red-500 live-pulse" /><span className="text-red-400 text-xs font-semibold">LIVE</span></span>}
                  </motion.button>
                );
              })}
              <div className="mt-6 mb-4 text-center"><p className="text-purple-400/30 text-[11px]">Zuraca TV 2025</p><p className="text-purple-400/20 text-[10px] mt-1">Todos los derechos reservados</p></div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
