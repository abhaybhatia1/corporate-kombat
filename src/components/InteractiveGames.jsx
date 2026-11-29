import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Trophy, Gamepad2, Gift, Shuffle, Flame, Key, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import { romanticMusic } from '../utils/audioSynth';
import { randomWhispers } from '../data/romanticContent';

export default function InteractiveGames({ onSendKiss, kissCount, girlfriendName }) {
  // 1. "How Much Do You Love Me?" state
  const [loveMeterValue, setLoveMeterValue] = useState(null);
  const [isCalculatingLove, setIsCalculatingLove] = useState(false);

  // 2. Mini-game state
  const [isGameRunning, setIsGameRunning] = useState(false);
  const [gameScore, setGameScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [basketX, setBasketX] = useState(50); // percentage 0 - 100
  const [fallingItems, setFallingItems] = useState([]);
  const [gameOverSummary, setGameOverSummary] = useState(null);
  const gameAreaRef = useRef(null);

  // 3. Surprise random whisper state
  const [currentWhisper, setCurrentWhisper] = useState(randomWhispers[0]);
  const [whisperKey, setWhisperKey] = useState(0);

  // 4. One Last Surprise State
  const [showSecretSurprise, setShowSecretSurprise] = useState(false);
  const [secretRevealed, setSecretRevealed] = useState(false);

  // --- 1. How Much Do You Love Me Handler ---
  const handleCalculateLove = () => {
    setIsCalculatingLove(true);
    romanticMusic.playPopSound();
    setLoveMeterValue(0);

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 25) + 15;
      if (progress >= 1000) {
        clearInterval(interval);
        setLoveMeterValue("∞ INFINITY %");
        setIsCalculatingLove(false);
        confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.6 }
        });
      } else {
        setLoveMeterValue(progress + "%");
      }
    }, 60);
  };

  // --- 2. Heart Catching Mini Game Logic ---
  const startGame = () => {
    setIsGameRunning(true);
    setGameScore(0);
    setTimeLeft(25);
    setFallingItems([]);
    setGameOverSummary(null);
    romanticMusic.playPopSound();
  };

  // Timer countdown
  useEffect(() => {
    if (!isGameRunning) return;
    if (timeLeft <= 0) {
      setIsGameRunning(false);
      setGameOverSummary(gameScore);
      confetti({ particleCount: 80, spread: 90 });
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isGameRunning, timeLeft, gameScore]);

  // Spawn and move falling hearts
  useEffect(() => {
    if (!isGameRunning) return;

    const spawnInterval = setInterval(() => {
      const items = ['💖', '❤️', '💕', '🌹', '✨', '🍓'];
      const newItem = {
        id: Math.random(),
        x: Math.random() * 88 + 6, // percent
        y: 0,
        speed: Math.random() * 1.5 + 2.2,
        char: items[Math.floor(Math.random() * items.length)],
        points: 10
      };
      setFallingItems((prev) => [...prev, newItem]);
    }, 650);

    const physicsInterval = setInterval(() => {
      setFallingItems((prev) => {
        const next = [];
        prev.forEach((item) => {
          const newY = item.y + item.speed;
          // Check collision with basket at bottom (y between 78 and 92)
          if (newY >= 80 && newY <= 92 && Math.abs(item.x - basketX) < 14) {
            // Caught!
            romanticMusic.playHeartCatchSound();
            setGameScore((s) => s + item.points);
          } else if (newY < 100) {
            next.push({ ...item, y: newY });
          }
        });
        return next;
      });
    }, 30);

    return () => {
      clearInterval(spawnInterval);
      clearInterval(physicsInterval);
    };
  }, [isGameRunning, basketX]);

  // Handle basket movement via mouse / touch inside game arena
  const handleMouseMoveArea = (e) => {
    if (!gameAreaRef.current) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const relativeX = ((clientX - rect.left) / rect.width) * 100;
    setBasketX(Math.min(92, Math.max(8, relativeX)));
  };

  // --- 3. Random Whisper Generator ---
  const handleNewWhisper = () => {
    romanticMusic.playPopSound();
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * randomWhispers.length);
    } while (randomWhispers[randomIndex] === currentWhisper && randomWhispers.length > 1);
    setCurrentWhisper(randomWhispers[randomIndex]);
    setWhisperKey((k) => k + 1);
  };

  return (
    <section id="interactive" style={{ padding: '6rem 1.5rem', position: 'relative' }}>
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
            <Gamepad2 size={14} color="#db2777" />
            <span>Playful Moments Together</span>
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
            Sweet & Fun Interactions ✨
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: '#83526a',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            A few little games and surprises designed just to make you giggle and smile!
          </p>
        </div>

        {/* Interactive Features Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem'
          }}
        >
          {/* Card 1: How Much Do You Love Me? */}
          <div
            className="glass-panel"
            style={{
              padding: '2.2rem',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1.5px solid rgba(251, 207, 232, 0.7)'
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#fce7f3',
                  color: '#be185d',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  marginBottom: '1rem'
                }}
              >
                <Flame size={14} />
                <span>The Cosmic Love-O-Meter</span>
              </div>

              <h3
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: '2rem',
                  color: '#831843',
                  marginBottom: '0.6rem'
                }}
              >
                How Much Do You Love Me?
              </h3>
              <p style={{ color: '#5c2d43', fontSize: '0.92rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                Ever wonder how much space you take up in my heart? Tap below to calculate with quantum romantic precision!
              </p>

              {/* Display Result Screen */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.85)',
                  border: '1.5px dashed #f472b6',
                  borderRadius: '16px',
                  padding: '1.2rem',
                  textAlign: 'center',
                  marginBottom: '1.5rem',
                  minHeight: '90px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {loveMeterValue === null ? (
                  <span style={{ color: '#9d174d', fontStyle: 'italic', fontSize: '0.95rem' }}>
                    Awaiting your calculation... 💖
                  </span>
                ) : (
                  <div>
                    <div
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: '1.8rem',
                        fontWeight: 800,
                        background: 'linear-gradient(135deg, #e11d48, #ec4899)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                      }}
                    >
                      {loveMeterValue}
                    </div>
                    {loveMeterValue.includes("INFINITY") && (
                      <div
                        style={{
                          fontSize: '0.9rem',
                          color: '#be185d',
                          fontWeight: 600,
                          marginTop: '4px',
                          fontFamily: "'Caveat', cursive",
                          fontSize: '1.25rem'
                        }}
                      >
                        "Warning: My love for you broke the meter and overflowed the universe!" 🚀❤️
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={handleCalculateLove}
              disabled={isCalculatingLove}
              className="btn-romantic"
              style={{ width: '100%' }}
            >
              <span>{isCalculatingLove ? "Measuring Heartbeats..." : "How Much Do You Love Me? 💓"}</span>
            </button>
          </div>

          {/* Card 2: Flying Kisses Sender */}
          <div
            className="glass-panel"
            style={{
              padding: '2.2rem',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1.5px solid rgba(251, 207, 232, 0.7)'
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#fce7f3',
                  color: '#be185d',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  marginBottom: '1rem'
                }}
              >
                <Heart size={14} fill="#be185d" />
                <span>Unlimited Kisses Delivery</span>
              </div>

              <h3
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: '2rem',
                  color: '#831843',
                  marginBottom: '0.6rem'
                }}
              >
                Send Me a Kiss 💋
              </h3>
              <p style={{ color: '#5c2d43', fontSize: '0.92rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                Press the button as many times as you want! Every press sends floating kisses flying across your screen.
              </p>

              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.85)',
                  border: '1px solid #fbcfe8',
                  borderRadius: '16px',
                  padding: '1.2rem',
                  textAlign: 'center',
                  marginBottom: '1.5rem'
                }}
              >
                <div style={{ fontSize: '0.85rem', color: '#9d174d', fontWeight: 600 }}>
                  Total Kisses Sent:
                </div>
                <div
                  style={{
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    color: '#e11d48',
                    fontFamily: "'Plus Jakarta Sans', sans-serif"
                  }}
                >
                  {kissCount} 💋
                </div>
                <div style={{ fontSize: '0.8rem', color: '#83526a', fontStyle: 'italic' }}>
                  {kissCount === 0
                    ? "Go ahead, send your first kiss!"
                    : kissCount < 10
                    ? "Mmm, warm and sweet!"
                    : "I am completely showered in your kisses! 🥰"}
                </div>
              </div>
            </div>

            <button
              onClick={onSendKiss}
              className="btn-romantic"
              style={{ width: '100%' }}
            >
              <span>Send Me a Kiss 💋</span>
            </button>
          </div>

          {/* Card 3: Random Whisper From My Heart */}
          <div
            className="glass-panel"
            style={{
              padding: '2.2rem',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1.5px solid rgba(251, 207, 232, 0.7)'
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#fce7f3',
                  color: '#be185d',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  marginBottom: '1rem'
                }}
              >
                <Sparkles size={14} />
                <span>Sweet Affirmation</span>
              </div>

              <h3
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: '2rem',
                  color: '#831843',
                  marginBottom: '0.6rem'
                }}
              >
                A Whisper From My Heart 💌
              </h3>
              <p style={{ color: '#5c2d43', fontSize: '0.92rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                Need a quick smile? Tap the button whenever you need a reminder of how cherished you are.
              </p>

              <div
                style={{
                  background: '#fffdf9',
                  border: '1.5px solid #fed7aa',
                  borderRadius: '16px',
                  padding: '1.4rem',
                  textAlign: 'center',
                  marginBottom: '1.5rem',
                  minHeight: '90px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(254, 215, 170, 0.2)'
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.p
                    key={whisperKey}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={{
                      fontFamily: "'Caveat', cursive",
                      fontSize: '1.45rem',
                      color: '#9d174d',
                      lineHeight: 1.35
                    }}
                  >
                    "{currentWhisper}"
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <button
              onClick={handleNewWhisper}
              className="btn-secondary-romantic"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Shuffle size={16} />
              <span>Whisper Something New ✨</span>
            </button>
          </div>
        </div>

        {/* Card 4: Cupid's Catch Mini-Game Section */}
        <div
          className="glass-panel"
          style={{
            padding: '2.5rem',
            borderRadius: '28px',
            marginBottom: '3rem',
            border: '2px solid rgba(251, 207, 232, 0.8)'
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <span
              style={{
                background: '#fce7f3',
                color: '#be185d',
                padding: '4px 14px',
                borderRadius: '999px',
                fontSize: '0.85rem',
                fontWeight: 700
              }}
            >
              🎮 MINI-GAME
            </span>
            <h3
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: '2.5rem',
                color: '#831843',
                marginTop: '0.5rem',
                marginBottom: '0.4rem'
              }}
            >
              Cupid's Heart-Catching Challenge 🏹❤️
            </h3>
            <p style={{ color: '#83526a', fontSize: '0.95rem' }}>
              Slide your finger or mouse to guide the love basket and catch as many falling hearts and blossoms as you can!
            </p>
          </div>

          {/* Game Canvas Container */}
          <div
            ref={gameAreaRef}
            onMouseMove={isGameRunning ? handleMouseMoveArea : undefined}
            onTouchMove={isGameRunning ? handleMouseMoveArea : undefined}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '680px',
              height: '360px',
              margin: '0 auto',
              background: 'radial-gradient(ellipse at bottom, #fff0f5 0%, #fdf2f8 70%, #fce7f3 100%)',
              borderRadius: '20px',
              border: '2px solid #f472b6',
              overflow: 'hidden',
              cursor: isGameRunning ? 'none' : 'default',
              boxShadow: 'inset 0 4px 15px rgba(244, 63, 94, 0.1)'
            }}
          >
            {/* Top Game HUD Bar */}
            <div
              style={{
                position: 'absolute',
                top: '12px',
                left: '16px',
                right: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                zIndex: 20
              }}
            >
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  padding: '6px 14px',
                  borderRadius: '999px',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  color: '#be185d',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.06)'
                }}
              >
                Score: {gameScore} pts
              </div>
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  padding: '6px 14px',
                  borderRadius: '999px',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  color: timeLeft <= 5 ? '#e11d48' : '#be185d',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.06)'
                }}
              >
                Time: {timeLeft}s
              </div>
            </div>

            {/* Falling Items */}
            {isGameRunning &&
              fallingItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    position: 'absolute',
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                    fontSize: '1.8rem',
                    transform: 'translate(-50%, -50%)',
                    pointerEvents: 'none',
                    userSelect: 'none'
                  }}
                >
                  {item.char}
                </div>
              ))}

            {/* The Basket / Love Collector */}
            <div
              style={{
                position: 'absolute',
                left: `${basketX}%`,
                bottom: '15px',
                transform: 'translateX(-50%)',
                width: '74px',
                height: '48px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #f43f5e, #ec4899)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                boxShadow: '0 6px 16px rgba(225, 29, 72, 0.45)',
                transition: isGameRunning ? 'none' : 'left 0.2s ease',
                pointerEvents: 'none'
              }}
            >
              <span style={{ fontSize: '1.5rem' }}>🧺💖</span>
            </div>

            {/* Start Overlay */}
            {!isGameRunning && gameOverSummary === null && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(4px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '2rem',
                  textAlign: 'center'
                }}
              >
                <Trophy size={48} color="#ec4899" style={{ marginBottom: '1rem' }} />
                <h4
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: '2.2rem',
                    color: '#831843',
                    marginBottom: '0.4rem'
                  }}
                >
                  Ready to Catch My Love?
                </h4>
                <p style={{ color: '#83526a', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
                  25 seconds of fast-paced heart-catching fun!
                </p>
                <button onClick={startGame} className="btn-romantic">
                  <span>Start Game 🚀</span>
                </button>
              </div>
            )}

            {/* Game Over Summary Modal */}
            {gameOverSummary !== null && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(255, 255, 255, 0.92)',
                  backdropFilter: 'blur(6px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '2rem',
                  textAlign: 'center'
                }}
              >
                <span style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🏆🎉</span>
                <h4
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: '2.4rem',
                    color: '#831843',
                    marginBottom: '0.2rem'
                  }}
                >
                  You Caught {gameOverSummary} Points of Love!
                </h4>
                <p
                  style={{
                    fontFamily: "'Caveat', cursive",
                    fontSize: '1.4rem',
                    color: '#be185d',
                    marginBottom: '1.5rem'
                  }}
                >
                  {gameOverSummary >= 150
                    ? "Official Championship Love! My heart is 100% yours forever! 💖"
                    : "Every single heart you caught was sent with love! 🥰"}
                </p>
                <button onClick={startGame} className="btn-romantic">
                  <span>Play Again 🔄</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Feature 5: "One Last Surprise" Button & Modal */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => {
              setShowSecretSurprise(true);
              romanticMusic.playPopSound();
              confetti({ particleCount: 60, spread: 70 });
            }}
            className="btn-romantic"
            style={{
              padding: '1.2rem 3rem',
              fontSize: '1.2rem',
              background: 'linear-gradient(135deg, #d946ef 0%, #ec4899 50%, #f43f5e 100%)',
              boxShadow: '0 15px 35px -5px rgba(217, 70, 239, 0.45)'
            }}
          >
            <Gift size={22} />
            <span>One Last Surprise 🎁</span>
          </button>
        </div>

      </div>

      {/* Secret Surprise Modal */}
      <AnimatePresence>
        {showSecretSurprise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 3000,
              background: 'rgba(20, 10, 15, 0.85)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem'
            }}
            onClick={() => setShowSecretSurprise(false)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel"
              style={{
                maxWidth: '560px',
                width: '100%',
                padding: '2.5rem',
                borderRadius: '28px',
                background: '#fffdf9',
                border: '2px solid #fbcfe8',
                boxShadow: '0 30px 70px rgba(0,0,0,0.3)',
                textAlign: 'center'
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #f43f5e, #ec4899)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  margin: '0 auto 1.2rem',
                  boxShadow: '0 8px 20px rgba(244, 63, 94, 0.4)'
                }}
              >
                <Gift size={32} />
              </div>

              <h3
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: '2.6rem',
                  color: '#831843',
                  marginBottom: '0.6rem'
                }}
              >
                The Hidden Love Vault 🗝️💖
              </h3>

              <p style={{ color: '#5c2d43', fontSize: '0.98rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                You unlocked our private couple coupon book! Redeemable anytime, never expires:
              </p>

              {/* Coupons List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                {[
                  { title: "💆 30-Minute Relaxing Massage", desc: "No questions asked, anytime you're stressed" },
                  { title: "🍦 Midnight Ice Cream or Dessert Run", desc: "Craving whatever you want, whenever you want" },
                  { title: "👑 You Win Any Argument Card", desc: "Play this card and I immediately apologize & agree!" },
                  { title: "🍿 Movie & Couch Snuggles Marathon", desc: "You pick all the movies, I make the snacks" }
                ].map((c) => (
                  <div
                    key={c.title}
                    style={{
                      background: '#fff0f5',
                      border: '1.5px dashed #f472b6',
                      borderRadius: '14px',
                      padding: '0.9rem 1.2rem',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ fontWeight: 700, color: '#9d174d', fontSize: '0.95rem' }}>{c.title}</div>
                    <div style={{ fontSize: '0.8rem', color: '#701a75' }}>{c.desc}</div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowSecretSurprise(false)}
                className="btn-romantic"
                style={{ width: '100%' }}
              >
                <span>Save To My Heart Forever 💖</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
