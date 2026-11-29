import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Camera, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { romanticMusic } from '../utils/audioSynth';

export default function MemoriesGallery({ memories, onOpenPersonalize }) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const [likedPhotos, setLikedPhotos] = useState({});
  const [isZoomed, setIsZoomed] = useState(false);

  const categories = ['All', 'Romantic', 'Dates', 'Adventures', 'Smiles'];

  const filteredMemories = selectedFilter === 'All'
    ? memories
    : memories.filter((m) => m.category === selectedFilter);

  const handleLike = (e, id) => {
    e.stopPropagation();
    romanticMusic.playPopSound();
    setLikedPhotos((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));

    confetti({
      particleCount: 20,
      spread: 40,
      origin: {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      },
      colors: ['#f43f5e', '#ec4899', '#fda4af']
    });
  };

  const openLightbox = (index) => {
    setActivePhotoIndex(index);
    setIsZoomed(false);
  };

  const closeLightbox = () => {
    setActivePhotoIndex(null);
    setIsZoomed(false);
  };

  const nextPhoto = () => {
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev + 1) % filteredMemories.length);
      setIsZoomed(false);
    }
  };

  const prevPhoto = () => {
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev - 1 + filteredMemories.length) % filteredMemories.length);
      setIsZoomed(false);
    }
  };

  return (
    <section id="memories" style={{ padding: '6rem 1.5rem', position: 'relative' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '999px',
              background: '#fdf2f8',
              border: '1px solid #fbcfe8',
              color: '#db2777',
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '1rem'
            }}
          >
            <Camera size={14} color="#db2777" />
            <span>Captured With Love</span>
          </div>

          <h2
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: 'clamp(2.8rem, 6vw, 4rem)',
              color: '#831843',
              lineHeight: 1.15,
              marginBottom: '0.8rem'
            }}
          >
            Moments I Never Want to Forget 📸
          </h2>
          <p
            style={{
              fontSize: '1.1rem',
              color: '#83526a',
              maxWidth: '620px',
              margin: '0 auto 2rem',
              lineHeight: 1.6
            }}
          >
            Every picture holds a feeling, a memory, and a reminder of how lucky I am to have you in my world.
          </p>

          {/* Filter Pills */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              flexWrap: 'wrap'
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                style={{
                  padding: '7px 18px',
                  borderRadius: '999px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: selectedFilter === cat ? '1px solid #ec4899' : '1px solid rgba(251, 207, 232, 0.7)',
                  background: selectedFilter === cat ? 'linear-gradient(135deg, #f43f5e, #ec4899)' : 'rgba(255, 255, 255, 0.85)',
                  color: selectedFilter === cat ? '#ffffff' : '#6b214f',
                  boxShadow: selectedFilter === cat ? '0 6px 16px rgba(236, 72, 153, 0.35)' : 'none',
                  transition: 'all 0.25s ease'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Photo Gallery Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '2rem'
          }}
        >
          {filteredMemories.map((photo, idx) => (
            <motion.div
              key={photo.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -8 }}
              className="glass-panel"
              style={{
                borderRadius: '24px',
                overflow: 'hidden',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                border: '1.5px solid rgba(251, 207, 232, 0.65)'
              }}
              onClick={() => openLightbox(idx)}
            >
              {/* Image Container with Polaroid feeling */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '260px',
                  overflow: 'hidden'
                }}
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.06)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />

                {/* Date Tag */}
                <span
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(8px)',
                    color: '#831843',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: '999px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  {photo.date}
                </span>

                {/* Heart React Button */}
                <button
                  onClick={(e) => handleLike(e, photo.id)}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(8px)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '38px',
                    height: '38px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
                    transition: 'transform 0.2s ease',
                    color: '#f43f5e'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  title="React with Love"
                >
                  <Heart
                    size={18}
                    fill={likedPhotos[photo.id] ? '#f43f5e' : 'none'}
                    color="#f43f5e"
                  />
                  {likedPhotos[photo.id] && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '-6px',
                        right: '-6px',
                        background: '#e11d48',
                        color: 'white',
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        padding: '1px 5px',
                        borderRadius: '999px'
                      }}
                    >
                      {likedPhotos[photo.id]}
                    </span>
                  )}
                </button>
              </div>

              {/* Caption Content */}
              <div style={{ padding: '1.4rem' }}>
                <h3
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: '1.6rem',
                    color: '#831843',
                    marginBottom: '0.4rem',
                    lineHeight: 1.2
                  }}
                >
                  {photo.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.92rem',
                    color: '#5c2d43',
                    lineHeight: 1.5,
                    marginBottom: '0.8rem'
                  }}
                >
                  {photo.caption}
                </p>
                <div
                  style={{
                    fontFamily: "'Caveat', cursive",
                    fontSize: '1.15rem',
                    color: '#be185d',
                    fontStyle: 'italic'
                  }}
                >
                  "{photo.note}"
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Customization tip */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button
            onClick={onOpenPersonalize}
            className="btn-secondary-romantic"
          >
            <Sparkles size={16} />
            <span>Click here to personalize names or memories</span>
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhotoIndex !== null && filteredMemories[activePhotoIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2000,
              background: 'rgba(15, 7, 12, 0.92)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem'
            }}
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                color: 'white',
                borderRadius: '50%',
                width: '44px',
                height: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 2010,
                transition: 'background 0.2s'
              }}
            >
              <X size={24} />
            </button>

            {/* Previous Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              style={{
                position: 'absolute',
                left: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                color: 'white',
                borderRadius: '50%',
                width: '48px',
                height: '48px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 2010
              }}
            >
              <ChevronLeft size={28} />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              style={{
                position: 'absolute',
                right: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                color: 'white',
                borderRadius: '50%',
                width: '48px',
                height: '48px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 2010
              }}
            >
              <ChevronRight size={28} />
            </button>

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '820px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                background: '#ffffff',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Photo Display */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxHeight: '520px',
                  background: '#000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}
              >
                <img
                  src={filteredMemories[activePhotoIndex].image}
                  alt={filteredMemories[activePhotoIndex].title}
                  style={{
                    width: '100%',
                    height: '100%',
                    maxHeight: '520px',
                    objectFit: isZoomed ? 'none' : 'contain',
                    transform: isZoomed ? 'scale(1.4)' : 'scale(1)',
                    transition: 'transform 0.3s ease',
                    cursor: isZoomed ? 'zoom-out' : 'zoom-in'
                  }}
                  onClick={() => setIsZoomed(!isZoomed)}
                />

                {/* Zoom Toggle Pill */}
                <button
                  onClick={() => setIsZoomed(!isZoomed)}
                  style={{
                    position: 'absolute',
                    bottom: '16px',
                    right: '16px',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(8px)',
                    border: 'none',
                    color: 'white',
                    borderRadius: '999px',
                    padding: '6px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                    fontSize: '0.8rem'
                  }}
                >
                  {isZoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                  <span>{isZoomed ? "Reset Zoom" : "Zoom In"}</span>
                </button>
              </div>

              {/* Caption and commentary */}
              <div style={{ padding: '1.8rem 2rem', background: '#fff' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                  <h3
                    style={{
                      fontFamily: "'Dancing Script', cursive",
                      fontSize: '2.2rem',
                      color: '#831843'
                    }}
                  >
                    {filteredMemories[activePhotoIndex].title}
                  </h3>
                  <span
                    style={{
                      background: '#fce7f3',
                      color: '#be185d',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      fontSize: '0.8rem',
                      fontWeight: 700
                    }}
                  >
                    {filteredMemories[activePhotoIndex].date}
                  </span>
                </div>

                <p style={{ color: '#4c1d33', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                  {filteredMemories[activePhotoIndex].caption}
                </p>

                <div
                  style={{
                    background: '#fdf2f8',
                    padding: '1rem 1.4rem',
                    borderRadius: '16px',
                    borderLeft: '4px solid #ec4899',
                    fontFamily: "'Caveat', cursive",
                    fontSize: '1.35rem',
                    color: '#9d174d'
                  }}
                >
                  "{filteredMemories[activePhotoIndex].note}"
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
