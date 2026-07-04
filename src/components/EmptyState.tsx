import React from 'react';
import { motion } from 'motion/react';
import { Plus, FolderPlus, Gamepad2, Info } from 'lucide-react';

interface EmptyStateProps {
  onAddClick: () => void;
  isDarkMode: boolean;
}

export default function EmptyState({ onAddClick, isDarkMode }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-20 px-6 text-center max-w-lg mx-auto"
    >
      {/* Visual illustration wrapper */}
      <div className={`relative mb-6 p-6 rounded-2xl border ${
        isDarkMode 
          ? 'bg-zinc-900 border-zinc-800 text-zinc-500' 
          : 'bg-zinc-50 border-zinc-200 text-zinc-400'
      }`}>
        <Gamepad2 className="w-16 h-16 stroke-[1.5]" />
        
        {/* Floating elements to add visual depth */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="absolute -top-2 -right-2 p-1.5 rounded-lg bg-red-600 text-white shadow-lg shadow-red-600/30"
        >
          <Plus className="w-4 h-4" />
        </motion.div>
      </div>

      <h3 className={`text-2xl font-black font-sans tracking-tight mb-2 ${
        isDarkMode ? 'text-zinc-100' : 'text-zinc-800'
      }`}>
        Belum ada game ditambahkan
      </h3>
      
      <p className={`text-sm leading-relaxed mb-8 ${
        isDarkMode ? 'text-zinc-400' : 'text-zinc-500'
      }`}>
        Daftar game Anda masih kosong. Tambahkan link Private Server Roblox Anda secara manual untuk mulai mengelola dan memainkannya dengan sekali klik.
      </p>

      {/* Guide Cards */}
      <div className={`w-full p-4 rounded-xl border text-left mb-8 flex items-start gap-3 text-xs leading-relaxed ${
        isDarkMode ? 'bg-zinc-900/40 border-zinc-800 text-zinc-400' : 'bg-zinc-100/50 border-zinc-200 text-zinc-600'
      }`}>
        <Info className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-zinc-300 dark:text-zinc-100">Cara Memulai:</span> Dapatkan link Private Server dari Roblox (misal link share private server Anda), klik tombol di bawah untuk mengupload thumbnail kustom Anda sendiri, beri nama, lalu simpan!
        </div>
      </div>

      <button
        id="empty-state-add-btn"
        onClick={onAddClick}
        className="px-8 py-4 rounded-xl font-bold text-base bg-red-600 hover:bg-red-700 text-white shadow-xl shadow-red-600/35 active:scale-95 hover:scale-[1.02] transition-all flex items-center justify-center gap-2.5"
      >
        <FolderPlus className="w-5 h-5" />
        <span>Tambah Game Sekarang</span>
      </button>
    </motion.div>
  );
}
