import React, { useState, useEffect } from 'react';
import { Heart, Clock, Calendar, Sparkles } from 'lucide-react';

export default function RelationshipTimer({ specialDate, girlfriendName }) {
  const [timeTogether, setTimeTogether] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const start = new Date(specialDate).getTime();
      const now = new Date().getTime();
      const difference = Math.max(0, now - start);

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeTogether({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [specialDate]);

  const units = [
    { label: 'Days', value: timeTogether.days },
    { label: 'Hours', value: timeTogether.hours },
    { label: 'Minutes', value: timeTogether.minutes },
    { label: 'Seconds', value: timeTogether.seconds }
  ];

  return (
    <div
      style={{
        maxWidth: '760px',
        margin: '0 auto',
        textAlign: 'center',
        padding: '0 1rem'
      }}
    >
      <div
        className="glass-panel"
        style={{
          padding: '2.2rem 1.8rem',
          border: '1px solid rgba(251, 207, 232, 0.8)',
          boxShadow: '0 20px 45px -15px rgba(225, 29, 72, 0.18)'
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: '#be185d',
            fontSize: '0.88rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            marginBottom: '0.8rem'
          }}
        >
          <Sparkles size={16} />
          <span>Every Second Spent Loving You</span>
          <Sparkles size={16} />
        </div>

        <h3
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: 'clamp(2rem, 5vw, 2.7rem)',
            color: '#831843',
            marginBottom: '1.6rem',
            lineHeight: 1.2
          }}
        >
          Cherishing {girlfriendName || "You"} For...
        </h3>

        {/* 4 Counter Pills */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
            gap: '1rem',
            marginBottom: '1.5rem'
          }}
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(253, 242, 248, 0.9))',
                border: '1.5px solid rgba(251, 207, 232, 0.7)',
                borderRadius: '18px',
                padding: '1.2rem 0.5rem',
                boxShadow: '0 8px 20px rgba(244, 63, 94, 0.08)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '-15px',
                  right: '-15px',
                  width: '45px',
                  height: '45px',
                  background: 'radial-gradient(circle, rgba(244, 114, 182, 0.2), transparent 70%)',
                  borderRadius: '50%'
                }}
              />
              <div
                style={{
                  fontSize: 'clamp(2rem, 4vw, 2.8rem)',
                  fontWeight: 800,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  background: 'linear-gradient(135deg, #e11d48, #db2777)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: 1.1
                }}
              >
                {unit.value}
              </div>
              <div
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#9d174d',
                  marginTop: '0.35rem',
                  letterSpacing: '0.5px'
                }}
              >
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        <p
          style={{
            fontSize: '1rem',
            color: '#701a75',
            fontStyle: 'italic',
            fontFamily: "'Caveat', cursive",
            fontSize: '1.35rem'
          }}
        >
          "And I would choose you in a hundred lifetimes, in any world, under any sky." 💫
        </p>
      </div>
    </div>
  );
}
