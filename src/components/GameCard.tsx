import React from 'react';
import { motion } from 'motion/react';
import { Heart, Edit2, Trash2, Play } from 'lucide-react';
import { RobloxGame } from '../types';

interface GameCardProps {
  key?: string;
  game: RobloxGame;
  onSelect: (game: RobloxGame) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onEdit: (game: RobloxGame, e: React.MouseEvent) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onCopyLink: (url: string, e: React.MouseEvent) => void;
  isDarkMode: boolean;
}

export default function GameCard({
  game,
  onSelect,
  onToggleFavorite,
  onEdit,
  onDelete,
  onCopyLink,
  isDarkMode,
}: GameCardProps) {
  return (
    <motion.div
      layout
      id={`game-card-${game.id}`}
      whileHover={{ y: -8, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative group flex flex-col rounded-xl overflow-hidden shadow-lg cursor-pointer transition-colors ${
        isDarkMode 
          ? 'bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:shadow-red-950/20' 
          : 'bg-white border border-zinc-200 hover:border-zinc-300 hover:shadow-zinc-300/50'
      }`}
      onClick={() => onSelect(game)}
    >
      {/* Poster Image Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-850">
        <img
          src={game.thumbnailUrl}
          alt={game.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {/* Dynamic Overlay on Hover (Steam/Netflix style) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
          
          {/* Top Quick Actions */}
          <div className="flex items-center justify-end gap-2 self-end">
            <button
              id={`copy-btn-hover-${game.id}`}
              onClick={(e) => onCopyLink(game.privateServerUrl, e)}
              className="p-1.5 rounded-full bg-black/60 backdrop-blur-md text-zinc-300 hover:text-emerald-400 hover:scale-110 active:scale-95 transition-all"
              title="Copy Link Server"
            >
              <span className="text-sm">📋</span>
            </button>
            <button
              id={`fav-btn-hover-${game.id}`}
              onClick={(e) => onToggleFavorite(game.id, e)}
              className="p-1.5 rounded-full bg-black/60 backdrop-blur-md text-zinc-300 hover:text-red-500 hover:scale-110 active:scale-95 transition-all"
              title={game.isFavorite ? 'Hapus dari Favorit' : 'Tambah ke Favorit'}
            >
              <Heart className={`w-4 h-4 ${game.isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </button>
            <button
              id={`edit-btn-hover-${game.id}`}
              onClick={(e) => onEdit(game, e)}
              className="p-1.5 rounded-full bg-black/60 backdrop-blur-md text-zinc-300 hover:text-amber-400 hover:scale-110 active:scale-95 transition-all"
              title="Edit Game"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              id={`delete-btn-hover-${game.id}`}
              onClick={(e) => onDelete(game.id, e)}
              className="p-1.5 rounded-full bg-black/60 backdrop-blur-md text-zinc-300 hover:text-red-500 hover:scale-110 active:scale-95 transition-all"
              title="Hapus Game"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Centered Play Trigger */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 rounded-full bg-red-600 text-white shadow-lg shadow-red-600/50 scale-75 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </div>

          {/* Bottom Info inside Hover */}
          <div className="space-y-1 text-white">
            <p className="text-xs text-red-500 font-extrabold tracking-wider uppercase">Roblox Server</p>
            <h4 className="font-bold text-sm leading-tight line-clamp-1">{game.name}</h4>
            {game.description && (
              <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                {game.description}
              </p>
            )}
          </div>
        </div>

        {/* Favorite Static Indicator Badge */}
        {game.isFavorite && (
          <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md z-10">
            <Heart className="w-3 h-3 fill-white text-white" />
            <span>Fav</span>
          </div>
        )}

        {/* Mobile Quick Action Strip (visible always on small touch screens when not hovered) */}
        <div className="absolute bottom-2 right-2 md:hidden flex items-center gap-1.5 z-10">
          <button
            id={`copy-btn-mobile-${game.id}`}
            onClick={(e) => onCopyLink(game.privateServerUrl, e)}
            className="p-2 rounded-full bg-black/75 backdrop-blur-md text-white shadow-md"
            title="Salin Link"
          >
            <span className="text-xs">📋</span>
          </button>
          <button
            id={`fav-btn-mobile-${game.id}`}
            onClick={(e) => onToggleFavorite(game.id, e)}
            className="p-2 rounded-full bg-black/75 backdrop-blur-md text-white shadow-md"
          >
            <Heart className={`w-3.5 h-3.5 ${game.isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
          <button
            id={`edit-btn-mobile-${game.id}`}
            onClick={(e) => onEdit(game, e)}
            className="p-2 rounded-full bg-black/75 backdrop-blur-md text-white shadow-md"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            id={`delete-btn-mobile-${game.id}`}
            onClick={(e) => onDelete(game.id, e)}
            className="p-2 rounded-full bg-black/75 backdrop-blur-md text-white shadow-md"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Card Info (static - always visible below card) */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <h3 className={`font-bold text-base leading-tight line-clamp-1 transition-colors ${
            isDarkMode ? 'text-zinc-100 group-hover:text-red-500' : 'text-zinc-800 group-hover:text-red-600'
          }`}>
            {game.name}
          </h3>
          {game.description ? (
            <p className={`text-xs line-clamp-2 leading-relaxed ${
              isDarkMode ? 'text-zinc-400' : 'text-zinc-500'
            }`}>
              {game.description}
            </p>
          ) : (
            <p className="text-xs text-zinc-500 italic">Tidak ada deskripsi.</p>
          )}

          {/* Copy Link static button */}
          <button
            id={`copy-btn-static-${game.id}`}
            onClick={(e) => onCopyLink(game.privateServerUrl, e)}
            className={`mt-2.5 w-full py-1.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              isDarkMode
                ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700/50'
                : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-700 border border-zinc-200'
            }`}
          >
            <span>📋</span>
            <span>Copy Link</span>
          </button>
        </div>

        {/* Launch Info */}
        <div className="pt-3 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/50 mt-2 text-[11px] font-medium text-zinc-500">
          <span>Ditambahkan</span>
          <span>{new Date(game.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</span>
        </div>
      </div>
    </motion.div>
  );
}
