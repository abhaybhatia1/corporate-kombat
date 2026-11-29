import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Send, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';
import { romanticMusic } from '../utils/audioSynth';

export default function LandingPage({ onUnlock, girlfriendName, nickname }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenSurprise = () => {
    setIsOpening(true);
    romanticMusic.playPopSound();
    romanticMusic.start(); // Start romantic music on interaction

    // Heart explosion confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#ec4899', '#fbcfe8', '#fda4af', '#f472b6'],
      shapes: ['circle']
    });

    setTimeout(() => {
      onUnlock();
    }, 1100);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        background: 'radial-gradient(ellipse at center, #fff0f5 0%, #fde2e8 50%, #f5d0fe 100%)',
        overflow: 'hidden'
      }}
    >
      {/* Ambient background glowing orbs */}
      <div
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(244, 114, 182, 0.25) 0%, transparent 70%)',
          filter: 'blur(50px)',
          animation: 'floatSlow 8s ease-in-out infinite'
        }}
      />

      <motion.div
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{
          maxWidth: '560px',
          width: '100%',
          textAlign: 'center',
          position: 'relative',
          zIndex: 10
        }}
      >
        {/* Cute top badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 20px',
            borderRadius: '9999px',
            background: 'rgba(255, 255, 255, 0.85)',
            border: '1px solid rgba(244, 114, 182, 0.4)',
            boxShadow: '0 4px 15px rgba(244, 63, 94, 0.1)',
            fontSize: '0.9rem',
            fontWeight: 600,
            color: '#be185d',
            marginBottom: '1.5rem'
          }}
        >
          <Sparkles size={16} color="#ec4899" />
          <span>Made With Infinite Love Just For You</span>
          <Sparkles size={16} color="#ec4899" />
        </motion.div>

        {/* Romantic Animated Headline */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: 'clamp(3.2rem, 8vw, 4.8rem)',
            fontWeight: 700,
            color: '#9d174d',
            lineHeight: 1.15,
            marginBottom: '0.8rem',
            textShadow: '0 4px 20px rgba(236, 72, 153, 0.2)'
          }}
        >
          Hey Beautiful ❤️
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 'clamp(1.05rem, 2.5vw, 1.25rem)',
            color: '#6b214f',
            marginBottom: '2.5rem',
            fontWeight: 400,
            lineHeight: 1.6
          }}
        >
          I made something special just for you...
        </motion.p>

        {/* Center Animated Pulsing Heart with Interactive Ripple */}
        <div
          style={{
            position: 'relative',
            width: '180px',
            height: '180px',
            margin: '0 auto 2.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          onClick={handleOpenSurprise}
        >
          {/* Pulsing ring layers */}
          <div
            style={{
              position: 'absolute',
              inset: '-15px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(244, 63, 94, 0.2) 0%, transparent 70%)',
              animation: 'heartPulse 2.2s infinite ease-in-out'
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '-35px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(236, 72, 153, 0.12) 0%, transparent 70%)',
              animation: 'heartPulse 2.2s infinite ease-in-out',
              animationDelay: '0.3s'
            }}
          />

          <motion.div
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            className="animate-heart-pulse"
            style={{
              width: '110px',
              height: '110px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 50%, #db2777 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 12px 35px rgba(225, 29, 72, 0.5), inset 0 2px 6px rgba(255, 255, 255, 0.4)',
              color: 'white',
              position: 'relative',
              zIndex: 5
            }}
          >
            <Heart size={54} fill="#ffffff" color="#ffffff" />
          </motion.div>
        </div>

        {/* Button: "Open Your Surprise 💌" */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <button
            onClick={handleOpenSurprise}
            className="btn-romantic"
            disabled={isOpening}
            style={{
              fontSize: '1.15rem',
              padding: '1.1rem 2.8rem',
              boxShadow: '0 12px 35px -5px rgba(225, 29, 72, 0.5)'
            }}
          >
            <span>{isOpening ? "Unfolding Our Magic..." : "Open Your Surprise 💌"}</span>
          </button>
        </motion.div>

        {/* Cute hint below button */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 1.1 }}
          style={{
            marginTop: '1.2rem',
            fontSize: '0.85rem',
            color: '#9d174d',
            fontStyle: 'italic',
            fontFamily: "'Caveat', cursive",
            fontSize: '1.25rem'
          }}
        >
          (Put your headphones on for the sweetest experience 🎶)
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
