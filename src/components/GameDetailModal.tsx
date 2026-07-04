import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Heart, Edit2, Trash2, Calendar, Link as LinkIcon } from 'lucide-react';
import { RobloxGame } from '../types';

interface GameDetailModalProps {
  game: RobloxGame | null;
  onClose: () => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onEdit: (game: RobloxGame) => void;
  onDelete: (id: string) => void;
  onCopyLink: (url: string) => void;
  isDarkMode: boolean;
}

export default function GameDetailModal({
  game,
  onClose,
  onToggleFavorite,
  onEdit,
  onDelete,
  onCopyLink,
  isDarkMode,
}: GameDetailModalProps) {
  if (!game) return null;

  const handleJoinServer = () => {
    window.open(game.privateServerUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          id={`detail-modal-${game.id}`}
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
          className={`relative w-full max-w-3xl rounded-2xl border overflow-hidden shadow-2xl z-10 max-h-[92vh] flex flex-col ${
            isDarkMode 
              ? 'bg-zinc-950 border-zinc-800 text-zinc-100' 
              : 'bg-white border-zinc-200 text-zinc-800'
          }`}
        >
          {/* Header Image Cover/Banner (Steam/Netflix style) */}
          <div className="relative h-64 md:h-80 w-full overflow-hidden bg-zinc-900 flex-shrink-0">
            {/* Blurry Backdrop Image */}
            <img
              src={game.thumbnailUrl}
              alt=""
              className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-40 select-none"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-black/35" />

            {/* Content Container inside Banner */}
            <div className="absolute inset-0 p-6 flex flex-col md:flex-row items-end gap-6 z-10">
              
              {/* Vertical Poster Cover */}
              <div className="relative w-28 md:w-36 aspect-[2/3] rounded-xl overflow-hidden shadow-2xl border border-white/10 hidden sm:block flex-shrink-0">
                <img
                  src={game.thumbnailUrl}
                  alt={game.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title & Type Information */}
              <div className="flex-1 space-y-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-red-600/95 text-white text-[10px] font-bold uppercase tracking-wider">
                    Roblox Private Server
                  </span>
                  {game.isFavorite && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/95 text-black text-[10px] font-bold uppercase tracking-wider">
                      ★ Favorit
                    </span>
                  )}
                </div>
                <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white font-sans drop-shadow-md">
                  {game.name}
                </h1>
                
                <div className="flex items-center gap-4 text-xs md:text-sm text-zinc-300">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                    {new Date(game.createdAt).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Close Button */}
            <button
              id="close-detail-modal"
              onClick={onClose}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80 hover:scale-105 active:scale-95 transition-all z-20"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Body Content */}
          <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-6">
            
            {/* Split Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Description & Link Col */}
              <div className="md:col-span-2 space-y-4">
                <h3 className="text-lg font-bold font-sans">Deskripsi Server</h3>
                {game.description ? (
                  <p className={`text-sm leading-relaxed whitespace-pre-wrap ${
                    isDarkMode ? 'text-zinc-300' : 'text-zinc-600'
                  }`}>
                    {game.description}
                  </p>
                ) : (
                  <p className="text-sm text-zinc-500 italic">Tidak ada deskripsi yang ditambahkan untuk server ini.</p>
                )}

                <div className="pt-4 space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                    <LinkIcon className="w-3.5 h-3.5" />
                    Link Roblox Server
                  </span>
                  <div className={`p-3 rounded-lg border flex items-center justify-between text-xs font-mono break-all ${
                    isDarkMode ? 'bg-zinc-900 border-zinc-800 text-zinc-400' : 'bg-zinc-50 border-zinc-200 text-zinc-600'
                  }`}>
                    <span className="line-clamp-1 flex-1 mr-4 select-all">{game.privateServerUrl}</span>
                  </div>
                </div>
              </div>

              {/* Action Column */}
              <div className="flex flex-col gap-3 justify-start">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 hidden md:block">
                  Kelola Game
                </h3>
                
                {/* Favorite Toggle Button */}
                <button
                  id="detail-fav-btn"
                  onClick={(e) => onToggleFavorite(game.id, e)}
                  className={`w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 border ${
                    game.isFavorite
                      ? 'bg-red-600/10 hover:bg-red-600/20 text-red-500 border-red-500/20'
                      : (isDarkMode 
                        ? 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border-zinc-800' 
                        : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border-zinc-200')
                  }`}
                >
                  <Heart className={`w-4 h-4 ${game.isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                  {game.isFavorite ? 'Favorit Saya' : 'Tambah ke Favorit'}
                </button>

                {/* Copy Link Button */}
                <button
                  id="detail-copy-btn"
                  onClick={() => onCopyLink(game.privateServerUrl)}
                  className={`w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 border ${
                    isDarkMode 
                      ? 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border-zinc-800' 
                      : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border-zinc-200'
                  }`}
                >
                  <span className="text-sm">📋</span>
                  Copy Link Server
                </button>

                {/* Edit Button */}
                <button
                  id="detail-edit-btn"
                  onClick={() => {
                    onEdit(game);
                  }}
                  className={`w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 border ${
                    isDarkMode 
                      ? 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border-zinc-800' 
                      : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border-zinc-200'
                  }`}
                >
                  <Edit2 className="w-4 h-4 text-amber-500" />
                  Edit Server
                </button>

                {/* Delete Button */}
                <button
                  id="detail-delete-btn"
                  onClick={() => {
                    if (confirm(`Apakah Anda yakin ingin menghapus "${game.name}"?`)) {
                      onDelete(game.id);
                    }
                  }}
                  className={`w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 border border-red-500/20 hover:bg-red-600 hover:text-white ${
                    isDarkMode 
                      ? 'bg-zinc-900/40 text-red-400' 
                      : 'bg-red-50/50 text-red-600'
                  }`}
                >
                  <Trash2 className="w-4 h-4" />
                  Hapus Game
                </button>
              </div>

            </div>

          </div>

          {/* Footer Join Action Bar */}
          <div className={`p-6 md:p-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${
            isDarkMode ? 'border-zinc-850 bg-zinc-900' : 'border-zinc-100 bg-zinc-50'
          }`}>
            <span className="text-xs text-zinc-500 hidden sm:block">
              Siap meluncur? Klik tombol untuk membuka game di Roblox atau salin linknya.
            </span>
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <button
                id="copy-server-big-btn"
                onClick={() => onCopyLink(game.privateServerUrl)}
                className={`w-full sm:w-auto px-6 py-4 rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2 border ${
                  isDarkMode
                    ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border-zinc-700'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-850 border-zinc-200'
                }`}
              >
                <span>📋 Copy Link</span>
              </button>
              <button
                id="join-server-big-btn"
                onClick={handleJoinServer}
                className="w-full sm:w-auto px-10 py-4 rounded-xl font-bold text-base bg-red-600 hover:bg-red-700 text-white shadow-xl shadow-red-600/30 active:scale-95 transition-all flex items-center justify-center gap-2.5"
              >
                <span>Join Private Server</span>
                <ExternalLink className="w-5 h-5" />
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
