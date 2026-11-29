import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Smile, Sun } from 'lucide-react';
import confetti from 'canvas-confetti';
import { romanticMusic } from '../utils/audioSynth';

export default function ForeverSection({ girlfriendName, boyfriendName }) {
  const [isHugging, setIsHugging] = useState(false);
  const [hugModalOpen, setHugModalOpen] = useState(false);

  const handleHug = () => {
    setIsHugging(true);
    romanticMusic.playPopSound();

    // Heart explosion confetti
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#f43f5e', '#fb7185', '#ec4899', '#fbcfe8', '#ffe4e6']
    });

    setTimeout(() => {
      setHugModalOpen(true);
      setIsHugging(false);
    }, 1200);
  };

  return (
    <section
      id="forever"
      style={{
        padding: '8rem 1.5rem 6rem',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
        background: 'radial-gradient(ellipse at bottom center, #fce7f3 0%, #fff1f2 40%, #fdf2f8 100%)'
      }}
    >
      {/* Background glowing aurora blobs */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(244, 63, 94, 0.18) 0%, rgba(236, 72, 153, 0.12) 50%, transparent 80%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />

      <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 10 }}>

        {/* Small sparkling badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 22px',
            borderRadius: '999px',
            background: 'rgba(255, 255, 255, 0.9)',
            border: '1.5px solid #fbcfe8',
            color: '#be185d',
            fontSize: '0.9rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            marginBottom: '2rem',
            boxShadow: '0 6px 20px rgba(236, 72, 153, 0.12)'
          }}
        >
          <Sparkles size={16} />
          <span>Forever & Always</span>
          <Sparkles size={16} />
        </motion.div>

        {/* Climax Statement */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: 'clamp(2.8rem, 6.5vw, 4.4rem)',
            color: '#831843',
            lineHeight: 1.2,
            marginBottom: '1.8rem',
            textShadow: '0 2px 15px rgba(244, 63, 94, 0.15)'
          }}
        >
          "Out of all the people in this world, I'm glad I found you. ❤️"
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontSize: 'clamp(1.1rem, 2.5vw, 1.25rem)',
            color: '#6b214f',
            maxWidth: '620px',
            margin: '0 auto 3rem',
            lineHeight: 1.7
          }}
        >
          In a world full of billions of stars, you are my entire constellation. Thank you for making my days brighter, my heart fuller, and my life infinitely more beautiful.
        </motion.p>

        {/* Central Hug Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <button
            onClick={handleHug}
            className="btn-romantic"
            disabled={isHugging}
            style={{
              padding: '1.25rem 3.4rem',
              fontSize: '1.3rem',
              borderRadius: '9999px',
              background: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 50%, #db2777 100%)',
              boxShadow: '0 16px 40px -5px rgba(225, 29, 72, 0.55)'
            }}
          >
            <span>{isHugging ? "Sending Warm Hug..." : "Hug Me 🤗"}</span>
          </button>
        </motion.div>

        {/* Sweet footer note */}
        <div style={{ marginTop: '5rem', paddingTop: '2.5rem', borderTop: '1px solid #fce7f3' }}>
          <p
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: '1.75rem',
              color: '#9d174d'
            }}
          >
            Handcrafted with infinite love & care by {boyfriendName || "Your Love"} for {girlfriendName || "My Favorite Person"} ✨
          </p>
          <p style={{ fontSize: '0.82rem', color: '#83526a', marginTop: '0.5rem' }}>
            © Forever • Every Second of Every Day
          </p>
        </div>

      </div>

      {/* Screen Warmth Glow Overlay on Hug */}
      {isHugging && <div className="hug-embrace-active" />}

      {/* Hug Sweet Message Modal */}
      <AnimatePresence>
        {hugModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 3500,
              background: 'rgba(25, 10, 18, 0.85)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem'
            }}
            onClick={() => setHugModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel"
              style={{
                maxWidth: '520px',
                width: '100%',
                padding: '2.8rem 2.2rem',
                borderRadius: '28px',
                background: '#fffdf9',
                border: '2px solid #fda4af',
                boxShadow: '0 30px 70px rgba(0,0,0,0.3)',
                textAlign: 'center'
              }}
            >
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #f43f5e, #fb7185)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  fontSize: '2.5rem',
                  boxShadow: '0 10px 25px rgba(244, 63, 94, 0.4)'
                }}
              >
                🤗💖
              </div>

              <h3
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: '2.8rem',
                  color: '#831843',
                  marginBottom: '1rem',
                  lineHeight: 1.15
                }}
              >
                Wrapped In My Arms
              </h3>

              <p
                style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: '1.6rem',
                  lineHeight: 1.5,
                  color: '#4c1d33',
                  marginBottom: '2rem'
                }}
              >
                "Close your eyes and feel this warm embrace. No matter how busy the world gets or how far away we are, you are my home, my peace, and my favorite place to be. I've got you forever."
              </p>

              <button
                onClick={() => setHugModalOpen(false)}
                className="btn-romantic"
                style={{ width: '100%' }}
              >
                <span>Hold This Feeling Tight ❤️</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
