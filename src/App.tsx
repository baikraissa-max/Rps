import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Plus, 
  Search, 
  Sun, 
  Moon, 
  Heart, 
  LayoutGrid, 
  ListFilter,
  Flame,
  Github,
  Trash2,
  Tv
} from 'lucide-react';
import { RobloxGame } from './types';
import GameCard from './components/GameCard';
import AddEditGameModal from './components/AddEditGameModal';
import GameDetailModal from './components/GameDetailModal';
import EmptyState from './components/EmptyState';
import HeroBanner from './components/HeroBanner';
import PWAInstallButton from './components/PWAInstallButton';

const STORAGE_KEY = 'roblox_private_servers_db';
const THEME_KEY = 'roblox_launcher_theme_dark';

export default function App() {
  // Offline State Persistence
  const [games, setGames] = useState<RobloxGame[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    return savedTheme ? JSON.parse(savedTheme) : true; // default true for Netflix/Steam vibe
  });

  // Modal & Selection States
  const [selectedGame, setSelectedGame] = useState<RobloxGame | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGame, setEditingGame] = useState<RobloxGame | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Filtering & Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'favorites'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'alphabetical'>('newest');

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
  }, [games]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, JSON.stringify(isDarkMode));
    // Apply Tailwind dark class
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Action Handlers
  const handleSaveGame = (gameData: Omit<RobloxGame, 'id' | 'createdAt' | 'isFavorite'>) => {
    if (editingGame) {
      // Edit existing game
      setGames(prev => prev.map(g => {
        if (g.id === editingGame.id) {
          const updated = {
            ...g,
            ...gameData,
          };
          // Sync selected game if it is currently open in detail modal
          if (selectedGame?.id === g.id) {
            setSelectedGame(updated);
          }
          return updated;
        }
        return g;
      }));
      setEditingGame(null);
    } else {
      // Add new game
      const newGame: RobloxGame = {
        id: crypto.randomUUID(),
        ...gameData,
        isFavorite: false,
        createdAt: Date.now(),
      };
      setGames(prev => [newGame, ...prev]);
    }
  };

  const handleDeleteGame = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    setGames(prev => prev.filter(g => g.id !== id));
    if (selectedGame?.id === id) {
      setSelectedGame(null);
    }
  };

  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setGames(prev => prev.map(g => {
      if (g.id === id) {
        const updated = { ...g, isFavorite: !g.isFavorite };
        if (selectedGame?.id === id) {
          setSelectedGame(updated);
        }
        return updated;
      }
      return g;
    }));
  };

  const handleOpenEdit = (game: RobloxGame, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setEditingGame(game);
    setIsFormOpen(true);
  };

  const handleCopyLink = (url: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url)
        .then(() => {
          setToastMessage('Link berhasil disalin!');
          setTimeout(() => setToastMessage(null), 2500);
        })
        .catch(() => {
          fallbackCopyText(url);
        });
    } else {
      fallbackCopyText(url);
    }
  };

  const fallbackCopyText = (url: string) => {
    const textArea = document.createElement('textarea');
    textArea.value = url;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      setToastMessage('Link berhasil disalin!');
      setTimeout(() => setToastMessage(null), 2500);
    } catch (err) {
      console.error('Failed to copy', err);
    }
    document.body.removeChild(textArea);
  };

  // Processing Filtered Games
  const filteredGames = games
    .filter(g => {
      const matchesSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (g.description || '').toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filterMode === 'all' || (filterMode === 'favorites' && g.isFavorite);
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortBy === 'alphabetical') {
        return a.name.localeCompare(b.name);
      }
      return b.createdAt - a.createdAt; // newest first
    });

  // Decide which game to feature in the Hero Banner
  // Feature the latest favorited game, or just the absolute latest added game
  const featuredGame = games.find(g => g.isFavorite) || games[0] || null;

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-[#09090b] text-zinc-100' : 'bg-[#f4f4f5] text-zinc-900'
    }`}>
      
      {/* Dynamic Header */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-all ${
        isDarkMode ? 'bg-[#09090b]/85 border-zinc-800/80 shadow-md' : 'bg-white/85 border-zinc-200/80 shadow-xs'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="p-2 rounded-xl bg-red-600 text-white shadow-lg shadow-red-600/30 flex items-center justify-center animate-pulse">
              <Gamepad2 className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h1 className="text-sm sm:text-lg font-black tracking-widest font-sans flex items-center gap-1.5 uppercase leading-none">
                ROBLOX <span className="text-red-500 font-extrabold text-xs sm:text-sm bg-red-500/10 px-1.5 py-0.5 rounded">RPS</span>
              </h1>
              <p className="text-[10px] text-zinc-500 font-medium tracking-tight">Private Server Launcher</p>
            </div>
          </div>

          {/* Search Bar - hidden on very small screens, visible elsewhere */}
          <div className="hidden md:flex items-center relative max-w-md w-full">
            <Search className="w-4.5 h-4.5 text-zinc-400 absolute left-3.5 pointer-events-none" />
            <input
              id="header-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari game Anda..."
              className={`w-full pl-10 pr-4 py-2 rounded-full border text-sm focus:outline-none focus:ring-2 focus:ring-red-500 transition-all ${
                isDarkMode 
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-100 placeholder-zinc-500' 
                  : 'bg-zinc-100 border-zinc-200 text-zinc-800 placeholder-zinc-400'
              }`}
            />
          </div>

          {/* Actions & Theme Toggles */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            
            {/* Install PWA Button */}
            <PWAInstallButton isDarkMode={isDarkMode} />

            {/* Add Game Button */}
            <button
              id="add-game-header-btn"
              onClick={() => {
                setEditingGame(null);
                setIsFormOpen(true);
              }}
              className="px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/20 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Tambah Game</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2.5 rounded-full border transition-colors ${
                isDarkMode 
                  ? 'bg-zinc-900 border-zinc-800 text-amber-400 hover:bg-zinc-800' 
                  : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-100'
              }`}
              title={isDarkMode ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'}
            >
              {isDarkMode ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Search for mobile */}
        <div className="md:hidden flex items-center relative w-full mb-6">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 pointer-events-none" />
          <input
            id="mobile-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari game Anda..."
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-red-500 transition-all ${
              isDarkMode 
                ? 'bg-zinc-900 border-zinc-800 text-zinc-100 placeholder-zinc-500' 
                : 'bg-zinc-100 border-zinc-200 text-zinc-800 placeholder-zinc-400'
            }`}
          />
        </div>

        {/* If database is empty, display Empty State */}
        {games.length === 0 ? (
          <div className="py-12">
            <EmptyState 
              onAddClick={() => {
                setEditingGame(null);
                setIsFormOpen(true);
              }} 
              isDarkMode={isDarkMode} 
            />
          </div>
        ) : (
          /* Normal Dashboard Layout with games */
          <div>
            
            {/* Netflix style Hero Banner of featured games (Only when no search/favorites filters are active to prevent clutter) */}
            {searchQuery === '' && filterMode === 'all' && (
              <HeroBanner 
                games={games} 
                onSelect={(g) => setSelectedGame(g)}
                onToggleFavorite={handleToggleFavorite}
                isDarkMode={isDarkMode}
              />
            )}

            {/* Filter and Row Header */}
            <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b ${
              isDarkMode ? 'border-zinc-850' : 'border-zinc-200'
            }`}>
              
              {/* Left tabs (Netflix/Steam Filter Rows) */}
              <div className="flex items-center p-1 rounded-xl bg-zinc-900/10 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <button
                  id="tab-all-games"
                  onClick={() => setFilterMode('all')}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                    filterMode === 'all'
                      ? 'bg-red-600 text-white shadow-md'
                      : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                  }`}
                >
                  <Tv className="w-4 h-4" />
                  Semua Game ({games.length})
                </button>
                <button
                  id="tab-favorite-games"
                  onClick={() => setFilterMode('favorites')}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                    filterMode === 'favorites'
                      ? 'bg-red-600 text-white shadow-md'
                      : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                  }`}
                >
                  <Heart className="w-4 h-4 fill-current" />
                  Favorit ({games.filter(g => g.isFavorite).length})
                </button>
              </div>

              {/* Right sorting controls */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <span className="text-xs text-zinc-400 font-medium whitespace-nowrap">Urutkan:</span>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'newest' | 'alphabetical')}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-medium focus:outline-none focus:ring-1 focus:ring-red-500 ${
                    isDarkMode 
                      ? 'bg-zinc-900 border-zinc-800 text-zinc-300' 
                      : 'bg-white border-zinc-200 text-zinc-700'
                  }`}
                >
                  <option value="newest">Baru Ditambahkan</option>
                  <option value="alphabetical">Nama A-Z</option>
                </select>
              </div>

            </div>

            {/* Row Title */}
            <div className="mb-4">
              <h2 className="text-lg sm:text-xl font-extrabold tracking-tight flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-500 fill-red-500/10" />
                <span>
                  {filterMode === 'favorites' ? 'Game Favorit Anda' : 'Katalog Server Anda'}
                </span>
                {searchQuery && (
                  <span className="text-xs font-normal text-zinc-500 normal-case">
                    (Hasil pencarian untuk "{searchQuery}")
                  </span>
                )}
              </h2>
            </div>

            {/* Grid Catalog */}
            {filteredGames.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-zinc-500 text-sm">Tidak ditemukan game yang cocok dengan kriteria Anda.</p>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="mt-3 text-xs text-red-500 font-bold hover:underline"
                  >
                    Bersihkan pencarian
                  </button>
                )}
              </div>
            ) : (
              <motion.div
                layout
                id="games-grid"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filteredGames.map((game) => (
                    <GameCard
                      key={game.id}
                      game={game}
                      onSelect={(g) => setSelectedGame(g)}
                      onToggleFavorite={handleToggleFavorite}
                      onEdit={(g, e) => handleOpenEdit(g, e)}
                      onDelete={(id, e) => {
                        if (confirm(`Apakah Anda yakin ingin menghapus "${game.name}"?`)) {
                          handleDeleteGame(id, e);
                        } else {
                          e.stopPropagation();
                        }
                      }}
                      onCopyLink={handleCopyLink}
                      isDarkMode={isDarkMode}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}

          </div>
        )}

      </main>

      {/* Modern Footer with credentials */}
      <footer className={`mt-24 border-t transition-colors ${
        isDarkMode ? 'border-zinc-900 bg-zinc-950/80 text-zinc-500' : 'border-zinc-200 bg-white text-zinc-400'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <p className="font-bold text-zinc-400 dark:text-zinc-300">Roblox Private Server Launcher &copy; 2026</p>
            <p className="mt-1">Simpan, kelola, dan akses private server Roblox favorit Anda secara instan dalam satu dashboard.</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="px-2.5 py-1 rounded bg-zinc-900 dark:bg-zinc-800 text-zinc-400 font-bold tracking-wider">
              OFFLINE SECURE STORAGE
            </span>
          </div>
        </div>
      </footer>

      {/* Add / Edit Game Modal */}
      <AddEditGameModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingGame(null);
        }}
        onSave={handleSaveGame}
        editingGame={editingGame}
        isDarkMode={isDarkMode}
      />

      {/* Game Detail Modal */}
      <GameDetailModal
        game={selectedGame}
        onClose={() => setSelectedGame(null)}
        onToggleFavorite={handleToggleFavorite}
        onEdit={(g) => {
          setSelectedGame(null);
          handleOpenEdit(g);
        }}
        onDelete={(id) => {
          handleDeleteGame(id);
        }}
        onCopyLink={(url) => handleCopyLink(url)}
        isDarkMode={isDarkMode}
      />

      {/* Floating Clipboard Copy Success Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-zinc-900 text-white border border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-850 px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-2.5 text-sm font-semibold"
          >
            <span className="text-emerald-500 font-extrabold text-base">✓</span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
