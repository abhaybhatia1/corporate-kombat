import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music, Heart } from 'lucide-react';
import { romanticMusic } from '../utils/audioSynth';

export default function AudioPlayer({ isPlaying, setIsPlaying }) {
  const toggleMusic = () => {
    const newState = romanticMusic.toggle();
    setIsPlaying(newState);
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 900
      }}
    >
      <button
        onClick={toggleMusic}
        className="glass-pill"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 18px',
          borderRadius: '9999px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          outline: 'none',
          color: '#be185d'
        }}
        title={isPlaying ? "Pause Romantic Music" : "Play Romantic Music"}
        aria-label="Toggle Romantic Music"
      >
        <div
          style={{
            position: 'relative',
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: isPlaying ? 'linear-gradient(135deg, #f43f5e, #ec4899)' : '#fce7f3',
            color: isPlaying ? '#ffffff' : '#be185d',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: isPlaying ? '0 0 14px rgba(244,63,94,0.6)' : 'none',
            transition: 'all 0.3s'
          }}
        >
          {isPlaying ? (
            <Volume2 size={16} />
          ) : (
            <VolumeX size={16} />
          )}
        </div>

        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, lineHeight: 1.2 }}>
            {isPlaying ? "Our Song Playing" : "Music Paused"}
          </div>
          <div style={{ fontSize: '0.7rem', color: '#9d174d', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span>Romantic Melody</span>
            {isPlaying && (
              <span style={{ display: 'inline-flex', gap: '2px', alignItems: 'flex-end', height: '10px' }}>
                <span className="sound-bar" style={{ width: '2px', height: '8px', background: '#ec4899', animation: 'floatSlow 0.6s infinite alternate' }} />
                <span className="sound-bar" style={{ width: '2px', height: '12px', background: '#f43f5e', animation: 'floatSlow 0.4s 0.2s infinite alternate' }} />
                <span className="sound-bar" style={{ width: '2px', height: '6px', background: '#ec4899', animation: 'floatSlow 0.5s 0.1s infinite alternate' }} />
              </span>
            )}
          </div>
        </div>
      </button>
    </div>
  );
}
