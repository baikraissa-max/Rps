import React, { useState, useEffect } from 'react';
import { Download, MonitorCheck } from 'lucide-react';

interface PWAInstallButtonProps {
  isDarkMode: boolean;
}

export default function PWAInstallButton({ isDarkMode }: PWAInstallButtonProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Listen for the custom PWA event
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Check if app is already running as standalone (installed)
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User response to install prompt: ${outcome}`);

    // Clear the saved prompt since it can only be used once
    setDeferredPrompt(null);
  };

  if (isInstalled) {
    return (
      <div className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
        isDarkMode ? 'bg-zinc-900 text-zinc-400' : 'bg-zinc-100 text-zinc-500'
      }`}>
        <MonitorCheck className="w-3.5 h-3.5 text-emerald-500" />
        <span>Terpasang</span>
      </div>
    );
  }

  if (!deferredPrompt) return null;

  return (
    <button
      id="pwa-install-btn"
      onClick={handleInstallClick}
      className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all bg-red-600 hover:bg-red-700 text-white shadow-md active:scale-95"
      title="Install Aplikasi ini sebagai PWA"
    >
      <Download className="w-3.5 h-3.5" />
      <span>Instal Aplikasi</span>
    </button>
  );
}
