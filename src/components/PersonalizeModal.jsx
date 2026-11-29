import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles, Heart, Save, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { romanticMusic } from '../utils/audioSynth';

export default function PersonalizeModal({ isOpen, onClose, coupleData, onSave }) {
  const [formData, setFormData] = useState({
    girlfriendName: coupleData.girlfriendName || "",
    boyfriendName: coupleData.boyfriendName || "",
    nickname: coupleData.nickname || "",
    specialDate: coupleData.specialDate ? coupleData.specialDate.slice(0, 10) : "2024-02-14",
    loveLetterText: coupleData.loveLetterText || ""
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    romanticMusic.playPopSound();
    confetti({ particleCount: 50, spread: 60 });
    onSave({
      ...formData,
      specialDate: `${formData.specialDate}T00:00:00`
    });
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 4000,
        background: 'rgba(20, 10, 15, 0.75)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem'
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel"
        style={{
          maxWidth: '540px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '2.2rem',
          borderRadius: '26px',
          background: '#fffdf9',
          border: '2px solid #fbcfe8',
          boxShadow: '0 25px 60px rgba(0,0,0,0.3)'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #f43f5e, #ec4899)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}
            >
              <Sparkles size={18} />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Dancing Script', cursive", fontSize: '1.9rem', color: '#831843' }}>
                Personalize Your Love Site ✨
              </h3>
              <p style={{ fontSize: '0.8rem', color: '#83526a' }}>
                Make it truly yours! Saved automatically in your browser.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: '#fdf2f8',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#831843'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#831843', marginBottom: '4px' }}>
              Her Name / How You Call Her ❤️
            </label>
            <input
              type="text"
              value={formData.girlfriendName}
              onChange={(e) => setFormData({ ...formData, girlfriendName: e.target.value })}
              placeholder="e.g. My Angel, Sarah, Ananya"
              required
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                border: '1.5px solid #fbcfe8',
                outline: 'none',
                fontFamily: 'inherit',
                fontSize: '0.95rem'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#831843', marginBottom: '4px' }}>
              Your Name / Sign-off ✍️
            </label>
            <input
              type="text"
              value={formData.boyfriendName}
              onChange={(e) => setFormData({ ...formData, boyfriendName: e.target.value })}
              placeholder="e.g. Your Akshay, Always Yours"
              required
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                border: '1.5px solid #fbcfe8',
                outline: 'none',
                fontFamily: 'inherit',
                fontSize: '0.95rem'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#831843', marginBottom: '4px' }}>
              Your Anniversary / Special Date 🗓️
            </label>
            <input
              type="date"
              value={formData.specialDate}
              onChange={(e) => setFormData({ ...formData, specialDate: e.target.value })}
              required
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                border: '1.5px solid #fbcfe8',
                outline: 'none',
                fontFamily: 'inherit',
                fontSize: '0.95rem'
              }}
            />
            <span style={{ fontSize: '0.75rem', color: '#9d174d', marginTop: '2px', display: 'block' }}>
              Powers the live Days/Hours/Minutes love timer!
            </span>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#831843', marginBottom: '4px' }}>
              Personal Love Letter Message 💌
            </label>
            <textarea
              rows={4}
              value={formData.loveLetterText}
              onChange={(e) => setFormData({ ...formData, loveLetterText: e.target.value })}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                border: '1.5px solid #fbcfe8',
                outline: 'none',
                fontFamily: "'Caveat', cursive",
                fontSize: '1.25rem',
                resize: 'vertical'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
            <button
              type="submit"
              className="btn-romantic"
              style={{ flex: 1, padding: '0.85rem 1.5rem' }}
            >
              <Save size={16} />
              <span>Save & Update Website</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary-romantic"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
