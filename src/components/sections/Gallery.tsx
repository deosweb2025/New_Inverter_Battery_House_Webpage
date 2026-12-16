import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Images, Video } from 'lucide-react';

// Load all client images from src/assets/images (excluding generated hero-1/2/3)
const imageModules = import.meta.glob('../../assets/images/*.{jpeg,jpg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const galleryImages = Object.entries(imageModules)
  .filter(([path]) => !path.includes('hero-'))
  .map(([, src], index) => ({
    id: index + 1,
    src,
    alt: `New Inverter Battery House Gallery ${index + 1}`,
  }));

// Load all client videos from src/assets/videos (excluding videos1 (9).mp4)
const videoModules = import.meta.glob('../../assets/videos/*.mp4', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const galleryVideos = Object.entries(videoModules)
  .filter(([path]) => !path.includes('videos1 (9).mp4'))
  .map(([, src], index) => ({
    id: index + 1,
    src,
  }));

export const Gallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');
  const [showAll, setShowAll] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleImages = showAll ? galleryImages : galleryImages.slice(0, 12);

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % galleryImages.length);
  };

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-32 bg-[#F8FAFC] border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-sky-600 mb-3">
            <Images className="w-4 h-4" />
            <span>Our Store &amp; Work</span>
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Product &amp; Installation Gallery
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Explore our genuine inverters, batteries, solar setups, kitchen chimneys, and water purifiers.
          </p>
        </div>

        {/* Photos / Videos Tabs */}
        <div className="flex justify-center gap-3 mb-10">
          <button
            type="button"
            onClick={() => setActiveTab('photos')}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === 'photos'
                ? 'animated-gradient-btn shadow-md'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-sky-400'
            }`}
          >
            <Images className="w-4 h-4" />
            <span>Photos ({galleryImages.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('videos')}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === 'videos'
                ? 'animated-gradient-btn shadow-md'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-sky-400'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Videos ({galleryVideos.length})</span>
          </button>
        </div>

        {/* Photos Grid */}
        {activeTab === 'photos' ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {visibleImages.map((img, idx) => (
                <motion.button
                  key={img.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative aspect-square overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-shadow focus:outline-none focus:ring-2 focus:ring-sky-600"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.button>
              ))}
            </div>

            {galleryImages.length > 12 && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="px-8 py-3.5 rounded-full animated-gradient-btn font-bold text-sm shadow-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  {showAll
                    ? 'Show Fewer Photos'
                    : `View All ${galleryImages.length} Photos`}
                </button>
              </div>
            )}
          </>
        ) : (
          /* Videos Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryVideos.map((vid) => (
              <div
                key={vid.id}
                className="animated-border-card"
              >
                <div className="animated-border-card-inner p-2 bg-white overflow-hidden">
                  <video
                    src={vid.src}
                    controls
                    preload="metadata"
                    playsInline
                    className="w-full aspect-video rounded-xl bg-slate-950 object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A1628]/95 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 p-3 rounded-full bg-white/10 border border-white/20 text-white hover:text-[#E6C36A] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/10 border border-white/20 text-white hover:text-[#E6C36A] transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.img
              key={galleryImages[selectedIndex].src}
              src={galleryImages[selectedIndex].src}
              alt={galleryImages[selectedIndex].alt}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl border border-white/15"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/10 border border-white/20 text-white hover:text-[#E6C36A] transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
