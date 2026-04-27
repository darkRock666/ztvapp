'use client';
import { useState } from 'react';
import Header from '@/components/zuraca/header';
import Sidebar from '@/components/zuraca/sidebar';
import VideoPlayer from '@/components/zuraca/video-player';
import BottomNav from '@/components/zuraca/bottom-nav';

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('live');
  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      <VideoPlayer isVisible={!sidebarOpen} />
      <Header onMenuToggle={() => setSidebarOpen(true)} />
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </div>
  );
}
