import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Sparkles, HeartHandshake, Smile, Stars, Flame, Heart, CheckCircle2, RotateCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { romanticMusic } from '../utils/audioSynth';

const iconMap = {
  Sun,
  Sparkles,
  HeartHandshake,
  Smile,
  Stars,
  Flame
};

export default function ReasonsLoveYou({ reasons }) {
  const [revealedIds, setRevealedIds] = useState({});

  const toggleReveal = (id, e) => {
    romanticMusic.playPopSound();
    const isNowRevealed = !revealedIds[id];
    setRevealedIds((prev) => ({
      ...prev,
      [id]: isNowRevealed
    }));

    if (isNowRevealed) {
      confetti({
        particleCount: 25,
        spread: 45,
        origin: {
          x: e ? e.clientX / window.innerWidth : 0.5,
          y: e ? e.clientY / window.innerHeight : 0.5
        },
        colors: ['#fb7185', '#f472b6', '#e879f9']
      });
    }
  };

  const revealedCount = Object.values(revealedIds).filter(Boolean).length;

  return (
    <section id="reasons" style={{ padding: '6rem 1.5rem', position: 'relative' }}>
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
            <Heart size={14} fill="#db2777" />
            <span>Countless Reasons, Infinite Love</span>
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
            Reasons Why I Love You 💗
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: '#83526a',
              maxWidth: '580px',
              margin: '0 auto 1.5rem',
              lineHeight: 1.6
            }}
          >
            There are thousands of reasons, but here are six little pieces of my heart that belong to you forever.
          </p>

          {/* Progress Pill */}
          <div
            className="glass-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 20px',
              borderRadius: '9999px',
              fontSize: '0.9rem',
              fontWeight: 600,
              color: '#be185d'
            }}
          >
            <CheckCircle2 size={16} color={revealedCount === reasons.length ? '#10b981' : '#ec4899'} />
            <span>
              {revealedCount === reasons.length
                ? "All 6 Reasons Unlocked! You have my entire heart 💖"
                : `Tap cards to reveal: ${revealedCount} of ${reasons.length} explored`}
            </span>
          </div>
        </div>

        {/* Reasons Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
            gap: '2rem'
          }}
        >
          {reasons.map((item, index) => {
            const Icon = iconMap[item.icon] || Heart;
            const isRevealed = !!revealedIds[item.id];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                onClick={(e) => toggleReveal(item.id, e)}
                className="glass-panel"
                style={{
                  minHeight: '260px',
                  borderRadius: '24px',
                  padding: '2rem',
                  cursor: 'pointer',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: isRevealed ? '2px solid #f472b6' : '1.5px solid rgba(251, 207, 232, 0.65)',
                  background: isRevealed
                    ? 'linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(254, 242, 242, 0.95))'
                    : 'rgba(255, 255, 255, 0.78)',
                  boxShadow: isRevealed
                    ? '0 20px 45px -10px rgba(244, 63, 94, 0.28)'
                    : '0 12px 30px -10px rgba(236, 72, 153, 0.12)',
                  transition: 'all 0.35s ease',
                  overflow: 'hidden'
                }}
              >
                {/* Top Row: Number & Icon */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #fce7f3, #ffe4e6)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#db2777',
                      boxShadow: '0 4px 12px rgba(244, 63, 94, 0.15)'
                    }}
                  >
                    <Icon size={22} />
                  </div>

                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.8rem',
                      fontWeight: 700,
                      color: '#f472b6',
                      opacity: 0.8
                    }}
                  >
                    {item.number}
                  </span>
                </div>

                {/* Body Content */}
                <div style={{ margin: '1.2rem 0' }}>
                  <h3
                    style={{
                      fontFamily: "'Dancing Script', cursive",
                      fontSize: '1.9rem',
                      color: '#831843',
                      marginBottom: '0.6rem',
                      lineHeight: 1.2
                    }}
                  >
                    {item.title}
                  </h3>

                  {!isRevealed ? (
                    <p style={{ color: '#83526a', fontSize: '0.98rem', lineHeight: 1.5 }}>
                      {item.short}
                    </p>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        color: '#4c1d33',
                        fontSize: '0.96rem',
                        lineHeight: 1.6,
                        background: '#fff0f5',
                        padding: '1rem',
                        borderRadius: '16px',
                        borderLeft: '3px solid #ec4899'
                      }}
                    >
                      {item.detailed}
                    </motion.div>
                  )}
                </div>

                {/* Bottom Footer: Reveal Status */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '0.8rem',
                    borderTop: '1px dashed rgba(251, 207, 232, 0.8)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: isRevealed ? '#be185d' : '#9d174d'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Heart size={14} fill={isRevealed ? '#f43f5e' : 'none'} color="#f43f5e" />
                    <span>{isRevealed ? "Unveiled with love" : "Click to read full secret"}</span>
                  </span>
                  <RotateCw size={14} style={{ opacity: 0.7 }} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
