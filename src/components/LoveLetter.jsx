import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, Sparkles, RotateCcw, PenTool, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { romanticMusic } from '../utils/audioSynth';

export default function LoveLetter({ customMessage, girlfriendName, boyfriendName }) {
  const [isOpen, setIsOpen] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [isTypingDone, setIsTypingDone] = useState(false);

  const fullLetter = customMessage || `Sometimes words aren't enough to explain how special you are to me. You make ordinary moments feel extraordinary. No matter how many days pass, I hope you always know how much you mean to me. This little website is just a small reminder that someone is thinking about you and smiling because of you. ❤️`;

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    romanticMusic.playPopSound();
    setIsOpen(true);

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#e11d48', '#f43f5e', '#fda4af', '#fecdd3']
    });
  };

  // Typewriter effect
  useEffect(() => {
    if (!isOpen) {
      setTypedText("");
      setIsTypingDone(false);
      return;
    }

    let i = 0;
    setTypedText("");
    setIsTypingDone(false);

    const timer = setInterval(() => {
      if (i < fullLetter.length) {
        setTypedText(fullLetter.slice(0, i + 1));
        i++;
      } else {
        setIsTypingDone(true);
        clearInterval(timer);
      }
    }, 28); // gentle reading speed

    return () => clearInterval(timer);
  }, [isOpen, fullLetter]);

  const handleReplay = (e) => {
    e.stopPropagation();
    romanticMusic.playPopSound();
    setTypedText("");
    setIsTypingDone(false);
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullLetter.length) {
        setTypedText(fullLetter.slice(0, i + 1));
        i++;
      } else {
        setIsTypingDone(true);
        clearInterval(timer);
      }
    }, 28);
  };

  return (
    <section id="letter" style={{ padding: '6rem 1.5rem', position: 'relative' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>

        {/* Section Header */}
        <div style={{ marginBottom: '3.5rem' }}>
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
            <Mail size={14} color="#db2777" />
            <span>Straight From My Heart</span>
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
            A Personal Love Letter 💌
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: '#83526a',
              maxWidth: '560px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            {isOpen
              ? "Every line written with you in mind..."
              : "Click the sealed envelope to break the seal and open my letter..."}
          </p>
        </div>

        {/* Interactive 3D Envelope & Letter Area */}
        <div style={{ position: 'relative', minHeight: isOpen ? '540px' : '320px', transition: 'min-height 0.6s ease' }}>

          {/* Sealed Envelope Graphic when closed */}
          {!isOpen && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              onClick={handleOpenEnvelope}
              className="envelope-container"
              style={{
                cursor: 'pointer',
                display: 'inline-block'
              }}
            >
              <div
                className="envelope-wrapper"
                style={{
                  position: 'relative',
                  width: '360px',
                  maxWidth: '90vw',
                  height: '240px',
                  background: 'linear-gradient(135deg, #fbcfe8 0%, #f472b6 100%)',
                  borderRadius: '16px',
                  boxShadow: '0 25px 50px -10px rgba(225, 29, 72, 0.35)',
                  overflow: 'visible',
                  border: '2px solid #f9a8d4'
                }}
              >
                {/* Envelope Flap Triangle */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: 0,
                    height: 0,
                    borderLeft: '180px solid transparent',
                    borderRight: '180px solid transparent',
                    borderTop: '130px solid #f472b6',
                    zIndex: 20,
                    filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))'
                  }}
                  className="envelope-flap"
                />

                {/* Envelope Front Left & Right Folds */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: 0,
                    height: 0,
                    borderBottom: '120px solid #f472b6',
                    borderLeft: '180px solid #fbcfe8',
                    zIndex: 15
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: 0,
                    height: 0,
                    borderBottom: '120px solid #f472b6',
                    borderRight: '180px solid #fbcfe8',
                    zIndex: 15
                  }}
                />

                {/* Wax Seal Stamp */}
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.92 }}
                  className="wax-seal"
                  title="Click to break wax seal!"
                >
                  <Heart size={26} fill="#ffffff" color="#ffffff" />
                </motion.div>

                {/* Tag on envelope */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '18px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 22,
                    background: 'rgba(255, 255, 255, 0.92)',
                    padding: '4px 16px',
                    borderRadius: '999px',
                    fontFamily: "'Caveat', cursive",
                    fontSize: '1.25rem',
                    color: '#9d174d',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  To My Favorite Person in the World 💖
                </div>
              </div>

              <div style={{ marginTop: '1.5rem', color: '#be185d', fontWeight: 600, fontSize: '0.95rem' }}>
                💌 Tap the wax seal to read
              </div>
            </motion.div>
          )}

          {/* Unfolded Handwritten Letter */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ y: 60, opacity: 0, scale: 0.9 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 40, opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="parchment-letter"
                style={{
                  maxWidth: '680px',
                  width: '100%',
                  margin: '0 auto',
                  padding: 'clamp(2rem, 5vw, 3.5rem)',
                  textAlign: 'left',
                  position: 'relative',
                  border: '1.5px solid #fed7aa',
                  boxShadow: '0 25px 60px -15px rgba(136, 19, 55, 0.18)'
                }}
              >
                {/* Stamp & Postmark in top right */}
                <div
                  style={{
                    position: 'absolute',
                    top: '24px',
                    right: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    opacity: 0.75
                  }}
                >
                  <div
                    style={{
                      border: '2px dashed #f43f5e',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      color: '#e11d48',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}
                  >
                    FIRST CLASS LOVE
                  </div>
                  <span style={{ fontSize: '0.65rem', color: '#9d174d', marginTop: '2px' }}>
                    Airmail • Priority Heart
                  </span>
                </div>

                {/* Salutation */}
                <div
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: 'clamp(2rem, 4vw, 2.5rem)',
                    color: '#831843',
                    marginBottom: '1.5rem',
                    fontWeight: 700
                  }}
                >
                  Dearest {girlfriendName || "Love"},
                </div>

                {/* Typewriter Body Paragraph */}
                <div
                  style={{
                    fontFamily: "'Caveat', cursive",
                    fontSize: 'clamp(1.45rem, 3.2vw, 1.85rem)',
                    lineHeight: 1.6,
                    color: '#3f1d2e',
                    minHeight: '160px',
                    whiteSpace: 'pre-line'
                  }}
                >
                  {typedText}
                  {!isTypingDone && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: '2px',
                        height: '1.3em',
                        background: '#e11d48',
                        marginLeft: '4px',
                        verticalAlign: 'middle',
                        animation: 'heartPulse 0.8s infinite'
                      }}
                    />
                  )}
                </div>

                {/* Sign-off */}
                <div
                  style={{
                    marginTop: '2.5rem',
                    paddingTop: '1.5rem',
                    borderTop: '1px dashed #fed7aa',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem'
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "'Dancing Script', cursive",
                        fontSize: '1.5rem',
                        color: '#9d174d'
                      }}
                    >
                      Forever and always yours,
                    </div>
                    <div
                      style={{
                        fontFamily: "'Caveat', cursive",
                        fontSize: '2rem',
                        fontWeight: 700,
                        color: '#e11d48'
                      }}
                    >
                      {boyfriendName || "With All My Love"} ❤️
                    </div>
                  </div>

                  {/* Actions: Replay animation / Close */}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={handleReplay}
                      className="btn-secondary-romantic"
                      style={{ padding: '0.45rem 1rem', fontSize: '0.82rem' }}
                      title="Replay typewriter writing effect"
                    >
                      <RotateCcw size={14} />
                      <span>Re-read</span>
                    </button>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="btn-secondary-romantic"
                      style={{ padding: '0.45rem 1rem', fontSize: '0.82rem' }}
                      title="Fold back into envelope"
                    >
                      <Mail size={14} />
                      <span>Fold Envelope</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
