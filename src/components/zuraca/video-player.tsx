'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Radio, Loader2 } from 'lucide-react';

interface VideoPlayerProps { isVisible: boolean; }

export default function VideoPlayer({ isVisible }: VideoPlayerProps) {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => { setIsLoading(true); const t = setTimeout(() => setIsLoading(false), 4000); return () => clearTimeout(t); }, [isVisible]);
  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className={`absolute inset-0 z-0 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A0533] via-[#0D0D1A] to-black" />
      <div className="absolute inset-0 flex items-center justify-center z-[1] pointer-events-none">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-white/5 flex items-center justify-center mb-3"><Radio className="w-10 h-10 text-purple-400/30" /></div>
          <p className="text-purple-400/20 text-sm font-medium">Zuraca TV</p>
          {isLoading && <div className="flex items-center justify-center gap-2 mt-3"><Loader2 className="w-4 h-4 text-purple-400/40 animate-spin" /><span className="text-purple-400/40 text-xs">Cargando senal...</span></div>}
        </div>
      </div>
      <iframe allowFullScreen src="https://tv3.bitstreaming.net/live-stream-video-widget/zuracatv" className="w-full h-full border-0 absolute inset-0 z-[2]" allow="autoplay; encrypted-media; fullscreen" title="Zuraca TV En Vivo" onLoad={() => setIsLoading(false)} />
      <div className="absolute top-16 left-4 z-10">
        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.8 }} className="flex items-center gap-2 bg-red-600/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg shadow-red-600/20">
          <span className="w-2 h-2 rounded-full bg-white live-pulse" />
          <span className="text-white text-xs font-bold tracking-wider">EN VIVO</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
