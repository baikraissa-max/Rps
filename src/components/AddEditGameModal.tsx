import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, Link2, Info, Check, Image as ImageIcon } from 'lucide-react';
import { RobloxGame } from '../types';
import { compressImage, isValidUrl, isRobloxLink } from '../utils';

interface AddEditGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (gameData: Omit<RobloxGame, 'id' | 'createdAt' | 'isFavorite'>) => void;
  editingGame?: RobloxGame | null;
  isDarkMode: boolean;
}

export default function AddEditGameModal({
  isOpen,
  onClose,
  onSave,
  editingGame,
  isDarkMode,
}: AddEditGameModalProps) {
  const [name, setName] = useState('');
  const [serverUrl, setServerUrl] = useState('');
  const [description, setDescription] = useState('');
  
  // Thumbnail options: 'upload' or 'url'
  const [thumbMode, setThumbMode] = useState<'upload' | 'url'>('upload');
  const [thumbUrl, setThumbUrl] = useState('');
  const [thumbBase64, setThumbBase64] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingGame) {
      setName(editingGame.name);
      setServerUrl(editingGame.privateServerUrl);
      setDescription(editingGame.description || '');
      
      if (editingGame.thumbnailUrl.startsWith('data:')) {
        setThumbMode('upload');
        setThumbBase64(editingGame.thumbnailUrl);
        setThumbUrl('');
      } else {
        setThumbMode('url');
        setThumbUrl(editingGame.thumbnailUrl);
        setThumbBase64('');
      }
    } else {
      setName('');
      setServerUrl('');
      setDescription('');
      setThumbUrl('');
      setThumbBase64('');
      setThumbMode('upload');
      setUploadError('');
    }
  }, [editingGame, isOpen]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processFile(file);
  };

  const processFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setUploadError('File harus berupa gambar');
      return;
    }
    setUploadError('');
    try {
      const compressed = await compressImage(file);
      setThumbBase64(compressed);
    } catch (err) {
      setUploadError('Gagal memproses gambar');
      console.error(err);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      alert('Nama game wajib diisi');
      return;
    }
    
    if (!serverUrl.trim() || !isValidUrl(serverUrl)) {
      alert('Masukkan link private server Roblox yang valid');
      return;
    }

    const finalThumbnail = thumbMode === 'upload' ? thumbBase64 : thumbUrl;
    
    // Fallback if no thumbnail is provided (we use an elegant standard default SVG gradient pattern instead of AI pictures)
    const defaultThumbnail = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 450' width='300' height='450'><rect width='300' height='450' fill='%2318181b'/><circle cx='150' cy='225' r='80' fill='%23ef4444' opacity='0.15'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%2371717a' font-weight='bold'>${encodeURIComponent(name.slice(0, 15))}</text></svg>`;

    onSave({
      name: name.trim(),
      privateServerUrl: serverUrl.trim(),
      description: description.trim(),
      thumbnailUrl: finalThumbnail.trim() || defaultThumbnail,
    });
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          id="add-edit-modal"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className={`relative w-full max-w-2xl rounded-2xl border overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col ${
            isDarkMode 
              ? 'bg-zinc-900 border-zinc-800 text-zinc-100' 
              : 'bg-white border-zinc-200 text-zinc-800'
          }`}
        >
          {/* Header */}
          <div className={`p-6 border-b flex items-center justify-between ${
            isDarkMode ? 'border-zinc-800' : 'border-zinc-100'
          }`}>
            <h2 className="text-xl font-bold font-sans tracking-tight">
              {editingGame ? '✏️ Edit Game Server' : '➕ Tambah Game Baru'}
            </h2>
            <button
              id="close-modal-btn"
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-zinc-100 text-zinc-500'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form id="game-form" onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 space-y-5">
            
            {/* Game Name */}
            <div className="space-y-1.5">
              <label htmlFor="game-name" className="text-sm font-semibold tracking-wide">
                Nama Game <span className="text-red-500">*</span>
              </label>
              <input
                id="game-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Blox Fruits, Adopt Me!, BedWars..."
                required
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-red-500 transition-all ${
                  isDarkMode 
                    ? 'bg-zinc-950 border-zinc-800 text-zinc-100 placeholder-zinc-500' 
                    : 'bg-zinc-50 border-zinc-200 text-zinc-800 placeholder-zinc-400'
                }`}
              />
            </div>

            {/* Private Server Link */}
            <div className="space-y-1.5">
              <label htmlFor="server-url" className="text-sm font-semibold tracking-wide">
                Link Private Server Roblox <span className="text-red-500">*</span>
              </label>
              <input
                id="server-url"
                type="url"
                value={serverUrl}
                onChange={(e) => setServerUrl(e.target.value)}
                placeholder="https://www.roblox.com/share?code=... atau https://www.roblox.com/games/..."
                required
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-red-500 transition-all ${
                  isDarkMode 
                    ? 'bg-zinc-950 border-zinc-800 text-zinc-100 placeholder-zinc-500' 
                    : 'bg-zinc-50 border-zinc-200 text-zinc-800 placeholder-zinc-400'
                }`}
              />
              {serverUrl && !isRobloxLink(serverUrl) && (
                <div className="flex items-center gap-1.5 text-amber-500 text-xs mt-1">
                  <Info className="w-3.5 h-3.5" />
                  <span>Ini mungkin bukan format link Roblox yang umum, tapi tetap bisa disimpan.</span>
                </div>
              )}
            </div>

            {/* Thumbnail Selector */}
            <div className="space-y-2">
              <label className="text-sm font-semibold tracking-wide flex items-center justify-between">
                <span>Poster / Thumbnail Game</span>
                <span className="text-xs text-zinc-500">Rekomendasi ratio 2:3 (Steam/Netflix style)</span>
              </label>
              
              {/* Tabs for Upload vs URL */}
              <div className={`flex p-1 rounded-lg border ${
                isDarkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-zinc-100 border-zinc-200'
              }`}>
                <button
                  id="tab-upload"
                  type="button"
                  onClick={() => setThumbMode('upload')}
                  className={`flex-1 py-2 text-xs font-medium rounded-md transition-all flex items-center justify-center gap-1.5 ${
                    thumbMode === 'upload'
                      ? (isDarkMode ? 'bg-zinc-800 text-white shadow-sm' : 'bg-white text-zinc-800 shadow-xs')
                      : 'text-zinc-500 hover:text-zinc-700'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload Gambar
                </button>
                <button
                  id="tab-url"
                  type="button"
                  onClick={() => setThumbMode('url')}
                  className={`flex-1 py-2 text-xs font-medium rounded-md transition-all flex items-center justify-center gap-1.5 ${
                    thumbMode === 'url'
                      ? (isDarkMode ? 'bg-zinc-800 text-white shadow-sm' : 'bg-white text-zinc-800 shadow-xs')
                      : 'text-zinc-500 hover:text-zinc-700'
                  }`}
                >
                  <Link2 className="w-3.5 h-3.5" />
                  Link Image URL
                </button>
              </div>

              {/* Upload Input Area */}
              {thumbMode === 'upload' ? (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
                    isDragging
                      ? 'border-red-500 bg-red-500/5'
                      : (isDarkMode 
                        ? 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/50' 
                        : 'border-zinc-200 hover:border-zinc-300 bg-zinc-50')
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  
                  {thumbBase64 ? (
                    <div className="relative group w-32 h-44 rounded-lg overflow-hidden border shadow-md">
                      <img
                        src={thumbBase64}
                        alt="Preview upload"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <span className="text-white text-xs bg-red-600 px-2 py-1 rounded">Ubah</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className={`p-3 rounded-full mb-3 ${
                        isDarkMode ? 'bg-zinc-900 text-zinc-400' : 'bg-zinc-100 text-zinc-500'
                      }`}>
                        <Upload className="w-6 h-6" />
                      </div>
                      <p className="text-sm font-medium">Seret & taruh gambar di sini, atau klik untuk memilih</p>
                      <p className="text-xs text-zinc-500 mt-1">Mendukung JPEG, PNG, WEBP (Maks 10MB)</p>
                    </>
                  )}
                  {uploadError && <p className="text-xs text-red-500 mt-2">{uploadError}</p>}
                </div>
              ) : (
                /* URL Input Area */
                <div className="space-y-3">
                  <input
                    id="thumb-url-input"
                    type="url"
                    value={thumbUrl}
                    onChange={(e) => setThumbUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-... atau URL gambar langsung"
                    className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-red-500 transition-all ${
                      isDarkMode 
                        ? 'bg-zinc-950 border-zinc-800 text-zinc-100 placeholder-zinc-500' 
                        : 'bg-zinc-50 border-zinc-200 text-zinc-800 placeholder-zinc-400'
                    }`}
                  />
                  {thumbUrl && isValidUrl(thumbUrl) && (
                    <div className="flex justify-center">
                      <div className="relative w-32 h-44 rounded-lg overflow-hidden border shadow-md bg-zinc-800 flex items-center justify-center">
                        <img
                          src={thumbUrl}
                          alt="Preview URL"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 450'><rect width='300' height='450' fill='%23ef4444'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='16' fill='white'>Gagal Load</text></svg>`;
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Optional Description */}
            <div className="space-y-1.5">
              <label htmlFor="game-desc" className="text-sm font-semibold tracking-wide">
                Deskripsi <span className="text-zinc-500 text-xs">(Opsional)</span>
              </label>
              <textarea
                id="game-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Masukkan detail tambahan tentang server private ini, jam mabar, info admin, aturan bermain, dsb."
                rows={3}
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-red-500 transition-all resize-none ${
                  isDarkMode 
                    ? 'bg-zinc-950 border-zinc-800 text-zinc-100 placeholder-zinc-500' 
                    : 'bg-zinc-50 border-zinc-200 text-zinc-800 placeholder-zinc-400'
                }`}
              />
            </div>
          </form>

          {/* Footer */}
          <div className={`p-6 border-t flex items-center justify-end gap-3 ${
            isDarkMode ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-100 bg-zinc-50/50'
          }`}>
            <button
              id="cancel-modal-btn"
              type="button"
              onClick={onClose}
              className={`px-5 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                isDarkMode 
                  ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300' 
                  : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-700'
              }`}
            >
              Batal
            </button>
            <button
              id="save-modal-btn"
              type="button"
              onClick={handleSubmit}
              className="px-6 py-2.5 rounded-lg font-semibold text-sm bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/20 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              {editingGame ? 'Simpan Perubahan' : 'Simpan Game'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
