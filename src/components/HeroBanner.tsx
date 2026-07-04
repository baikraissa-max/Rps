import React from 'react';
import { Play, Info, Heart } from 'lucide-react';
import { RobloxGame } from '../types';

interface HeroBannerProps {
  game: RobloxGame | null;
  onSelect: (game: RobloxGame) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  isDarkMode: boolean;
}

export default function HeroBanner({
  game,
  onSelect,
  onToggleFavorite,
  isDarkMode,
}: HeroBannerProps) {
  if (!game) return null;

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(game.privateServerUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      id={`hero-banner-${game.id}`}
      onClick={() => onSelect(game)}
      className={`relative w-full rounded-2xl overflow-hidden shadow-2xl mb-10 cursor-pointer group border ${
        isDarkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-zinc-100 border-zinc-200'
      }`}
    >
      {/* Background Cover */}
      <div className="relative h-72 sm:h-96 md:h-[420px] w-full overflow-hidden">
        {/* Cinematic wide background with high blur for fallback covers */}
        <img
          src={game.thumbnailUrl}
          alt=""
          className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-30 select-none"
        />
        {/* Sharp background image */}
        <img
          src={game.thumbnailUrl}
          alt={game.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Ambient Overlay Gradients (Netflix Style black/white fade) */}
        <div className={`absolute inset-0 bg-gradient-to-t ${
          isDarkMode 
            ? 'from-zinc-950 via-zinc-950/40 to-transparent' 
            : 'from-white via-white/50 to-transparent'
        }`} />
        <div className={`absolute inset-0 bg-gradient-to-r ${
          isDarkMode 
            ? 'from-zinc-950/90 via-zinc-950/30 to-transparent' 
            : 'from-white/90 via-white/40 to-transparent'
        }`} />

        {/* Floating details wrapper */}
        <div className="absolute inset-0 p-6 sm:p-10 md:p-12 flex flex-col justify-end max-w-2xl z-10 space-y-4">
          
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-widest shadow-md">
              FEATURED SERVER
            </span>
            {game.isFavorite && (
              <span className="px-2.5 py-1 rounded-full bg-amber-500 text-black text-[10px] font-extrabold uppercase tracking-widest shadow-md">
                FAVORITE
              </span>
            )}
          </div>

          <h2 className={`text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none font-sans drop-shadow-md uppercase ${
            isDarkMode ? 'text-white' : 'text-zinc-900'
          }`}>
            {game.name}
          </h2>

          {game.description ? (
            <p className={`text-sm sm:text-base leading-relaxed line-clamp-3 max-w-xl ${
              isDarkMode ? 'text-zinc-300 drop-shadow-sm' : 'text-zinc-600'
            }`}>
              {game.description}
            </p>
          ) : (
            <p className={`text-sm sm:text-base italic ${
              isDarkMode ? 'text-zinc-400' : 'text-zinc-500'
            }`}>
              Belum ada deskripsi untuk server ini. Klik di sini untuk menambahkan detail.
            </p>
          )}

          {/* Action Trigger Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              id="hero-play-btn"
              onClick={handlePlay}
              className="px-6 sm:px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base bg-red-600 hover:bg-red-700 text-white shadow-xl shadow-red-600/30 active:scale-95 transition-all flex items-center gap-2.5"
            >
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
              <span>Join Server</span>
            </button>
            
            <button
              id="hero-info-btn"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(game);
              }}
              className={`px-5 sm:px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base transition-all flex items-center gap-2 border ${
                isDarkMode 
                  ? 'bg-zinc-900/80 hover:bg-zinc-800 text-zinc-100 border-zinc-800' 
                  : 'bg-white/80 hover:bg-white text-zinc-800 border-zinc-200'
              }`}
            >
              <Info className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Info Detail</span>
            </button>

            <button
              id="hero-fav-btn"
              onClick={(e) => onToggleFavorite(game.id, e)}
              className={`p-3.5 rounded-xl border transition-all flex items-center justify-center ${
                game.isFavorite
                  ? 'bg-red-600/10 border-red-500/30 text-red-500 hover:bg-red-600/20'
                  : (isDarkMode 
                    ? 'bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 border-zinc-800' 
                    : 'bg-white/80 hover:bg-white text-zinc-500 border-zinc-200')
              }`}
              title={game.isFavorite ? 'Hapus dari Favorit' : 'Tambah ke Favorit'}
            >
              <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${game.isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
