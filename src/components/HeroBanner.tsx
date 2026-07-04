import React, { useRef, useState, useEffect } from 'react';
import { Play, Info, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { RobloxGame } from '../types';

interface HeroBannerProps {
  games: RobloxGame[];
  onSelect: (game: RobloxGame) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  isDarkMode: boolean;
}

export default function HeroBanner({
  games,
  onSelect,
  onToggleFavorite,
  isDarkMode,
}: HeroBannerProps) {
  // If there are no games, don't show the banner
  if (!games || games.length === 0) return null;

  // Let's filter to feature the latest 5 games (to keep it organized and premium like Steam frontpage)
  const featuredGames = games.slice(0, 5);

  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);
  const [dragged, setDragged] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-slide effect (only if user is not dragging and there are multiple slides)
  useEffect(() => {
    if (featuredGames.length <= 1 || isDragging) return;

    const interval = setInterval(() => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const nextIndex = (activeIndex + 1) % featuredGames.length;
      
      containerRef.current.scrollTo({
        left: nextIndex * width,
        behavior: 'smooth',
      });
      setActiveIndex(nextIndex);
    }, 6000); // changes slide every 6 seconds

    return () => clearInterval(interval);
  }, [activeIndex, featuredGames.length, isDragging]);

  // Handle Scroll to update active indicators
  const handleScroll = () => {
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth;
    if (width === 0) return;
    const scrollPosition = containerRef.current.scrollLeft;
    const index = Math.round(scrollPosition / width);
    if (index !== activeIndex && index >= 0 && index < featuredGames.length) {
      setActiveIndex(index);
    }
  };

  // Mouse Drag Event Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current || featuredGames.length <= 1) return;
    setIsDragging(true);
    setDragged(false);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeftState(containerRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walkDistance = (x - startX) * 1.5; // Drag sensitivity
    
    if (Math.abs(walkDistance) > 8) {
      setDragged(true);
    }
    containerRef.current.scrollLeft = scrollLeftState - walkDistance;
  };

  const handleMouseUpOrLeave = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (containerRef.current) {
      const width = containerRef.current.clientWidth;
      const exactIndex = containerRef.current.scrollLeft / width;
      const roundedIndex = Math.round(exactIndex);
      
      containerRef.current.scrollTo({
        left: roundedIndex * width,
        behavior: 'smooth',
      });
      setActiveIndex(roundedIndex);
    }
  };

  // Button Action Handlers
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth;
    const targetIndex = Math.max(0, activeIndex - 1);
    
    containerRef.current.scrollTo({
      left: targetIndex * width,
      behavior: 'smooth',
    });
    setActiveIndex(targetIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth;
    const targetIndex = Math.min(featuredGames.length - 1, activeIndex + 1);
    
    containerRef.current.scrollTo({
      left: targetIndex * width,
      behavior: 'smooth',
    });
    setActiveIndex(targetIndex);
  };

  const handleIndicatorClick = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth;
    
    containerRef.current.scrollTo({
      left: index * width,
      behavior: 'smooth',
    });
    setActiveIndex(index);
  };

  const handleJoinServer = (game: RobloxGame, e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(game.privateServerUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative group w-full mb-10 select-none">
      
      {/* Scrollable Carousel Wrapper */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className={`w-full h-72 sm:h-96 md:h-[420px] rounded-2xl border overflow-hidden shadow-2xl flex scrollbar-none scroll-smooth snap-x snap-mandatory ${
          isDragging ? 'cursor-grabbing' : 'cursor-pointer'
        } ${
          isDarkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-zinc-100 border-zinc-200'
        }`}
        style={{ contentVisibility: 'auto' }}
      >
        {featuredGames.map((game, idx) => (
          <div
            key={game.id}
            onClick={() => {
              if (!dragged) onSelect(game);
            }}
            className="w-full h-full flex-shrink-0 snap-center relative overflow-hidden flex flex-col justify-end"
          >
            {/* Cinematic wide blurred background layer for premium cover depth */}
            <img
              src={game.thumbnailUrl}
              alt=""
              className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-30 select-none pointer-events-none"
              referrerPolicy="no-referrer"
            />
            {/* Main sharp picture */}
            <img
              src={game.thumbnailUrl}
              alt={game.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-103 pointer-events-none"
              referrerPolicy="no-referrer"
            />

            {/* Ambient Overlay Gradients (Netflix/Steam aesthetic) */}
            <div className={`absolute inset-0 bg-gradient-to-t ${
              isDarkMode 
                ? 'from-zinc-950 via-zinc-950/45 to-transparent' 
                : 'from-white via-white/55 to-transparent'
            }`} />
            <div className={`absolute inset-0 bg-gradient-to-r ${
              isDarkMode 
                ? 'from-zinc-950/90 via-zinc-950/30 to-transparent' 
                : 'from-white/95 via-white/45 to-transparent'
            }`} />

            {/* Content Details Block */}
            <div className="absolute inset-0 p-6 sm:p-10 md:p-12 flex flex-col justify-end max-w-2xl z-10 space-y-4">
              
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-widest shadow-md">
                  FEATURED SERVER
                </span>
                {game.isFavorite && (
                  <span className="px-2.5 py-1 rounded-full bg-amber-500 text-black text-[10px] font-extrabold uppercase tracking-widest shadow-md">
                    ★ FAVORITE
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
                  Belum ada deskripsi untuk server ini. Klik di sini untuk melihat detail lengkapnya.
                </p>
              )}

              {/* Action Buttons inside slide */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  id={`hero-join-btn-${game.id}`}
                  onClick={(e) => handleJoinServer(game, e)}
                  className="px-6 sm:px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base bg-red-600 hover:bg-red-700 text-white shadow-xl shadow-red-600/30 active:scale-95 transition-all flex items-center gap-2.5 cursor-pointer"
                >
                  <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
                  <span>Join Server</span>
                </button>
                
                <button
                  id={`hero-info-btn-${game.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(game);
                  }}
                  className={`px-5 sm:px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base transition-all flex items-center gap-2 border cursor-pointer ${
                    isDarkMode 
                      ? 'bg-zinc-900/80 hover:bg-zinc-800 text-zinc-100 border-zinc-800' 
                      : 'bg-white/80 hover:bg-white text-zinc-800 border-zinc-200'
                  }`}
                >
                  <Info className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Detail</span>
                </button>

                <button
                  id={`hero-fav-btn-${game.id}`}
                  onClick={(e) => onToggleFavorite(game.id, e)}
                  className={`p-3.5 rounded-xl border transition-all flex items-center justify-center cursor-pointer ${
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
        ))}
      </div>

      {/* Navigation Arrow buttons - Hidden on mobile, only shown if there are multiple slides */}
      {featuredGames.length > 1 && (
        <>
          <button
            id="banner-prev-btn"
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/10 hidden md:flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-xl"
            title="Slide Sebelumnya"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            id="banner-next-btn"
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/10 hidden md:flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-xl"
            title="Slide Selanjutnya"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Bullet Indicator dots - Hidden if only 1 slide exists */}
      {featuredGames.length > 1 && (
        <div className="absolute bottom-5 right-10 z-20 flex items-center gap-2">
          {featuredGames.map((_, index) => (
            <button
              key={index}
              onClick={(e) => handleIndicatorClick(index, e)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'bg-red-600 w-6'
                  : 'bg-zinc-500/60 hover:bg-zinc-400/80'
              }`}
              title={`Buka slide ke-${index + 1}`}
            />
          ))}
        </div>
      )}

    </div>
  );
}
