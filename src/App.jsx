import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LandingPage from './components/LandingPage';
import Navbar from './components/Navbar';
import FloatingParticles from './components/FloatingParticles';
import AudioPlayer from './components/AudioPlayer';
import RelationshipTimer from './components/RelationshipTimer';
import LoveStoryTimeline from './components/LoveStoryTimeline';
import MemoriesGallery from './components/MemoriesGallery';
import ReasonsLoveYou from './components/ReasonsLoveYou';
import LoveLetter from './components/LoveLetter';
import InteractiveGames from './components/InteractiveGames';
import ForeverSection from './components/ForeverSection';
import PersonalizeModal from './components/PersonalizeModal';
import {
  defaultCoupleData,
  loveStoryMilestones,
  memoryGallery,
  reasonsILoveYou
} from './data/romanticContent';
import { romanticMusic } from './utils/audioSynth';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [personalizeOpen, setPersonalizeOpen] = useState(false);
  const [kissCount, setKissCount] = useState(0);
  const [flyingKisses, setFlyingKisses] = useState([]);

  // LocalStorage persistence for couple personalization
  const [coupleData, setCoupleData] = useState(() => {
    try {
      const saved = localStorage.getItem('romantic_couple_data');
      return saved ? JSON.parse(saved) : defaultCoupleData;
    } catch {
      return defaultCoupleData;
    }
  });

  const handleSavePersonalize = (newData) => {
    setCoupleData(newData);
    try {
      localStorage.setItem('romantic_couple_data', JSON.stringify(newData));
    } catch (e) {
      console.warn("Storage not available", e);
    }
  };

  // Flying Kiss generator
  const handleSendKiss = () => {
    romanticMusic.playKissSound();
    setKissCount((k) => k + 1);

    const icons = ['💋', '💖', '😘', '💕', '✨'];
    const newKisses = Array.from({ length: 4 }).map(() => ({
      id: Math.random(),
      left: Math.random() * 80 + 10, // 10% to 90%
      bottom: Math.random() * 40 + 20, // 20px to 60px
      icon: icons[Math.floor(Math.random() * icons.length)],
      size: Math.random() * 1.5 + 1.8 // rem
    }));

    setFlyingKisses((prev) => [...prev, ...newKisses]);

    setTimeout(() => {
      setFlyingKisses((prev) => prev.filter((k) => !newKisses.includes(k)));
    }, 2500);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Background Floating Hearts, Petals and Star Dust */}
      <FloatingParticles />

      {/* Screen-Wide Flying Kisses Animation Layer */}
      {flyingKisses.map((k) => (
        <div
          key={k.id}
          className="flying-kiss-element"
          style={{
            left: `${k.left}%`,
            bottom: `${k.bottom}px`,
            fontSize: `${k.size}rem`
          }}
        >
          {k.icon}
        </div>
      ))}

      {/* 1. Landing Screen Gate */}
      <AnimatePresence>
        {!isUnlocked && (
          <LandingPage
            onUnlock={() => {
              setIsUnlocked(true);
              setIsPlayingMusic(true);
            }}
            girlfriendName={coupleData.girlfriendName}
            nickname={coupleData.nickname}
          />
        )}
      </AnimatePresence>

      {/* Main Website Content (Visible after clicking 'Open Your Surprise 💌') */}
      {isUnlocked && (
        <motion.main
          id="top"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          style={{ position: 'relative', zIndex: 10 }}
        >
          {/* Top Glass Navbar */}
          <Navbar
            onSendKiss={handleSendKiss}
            kissCount={kissCount}
            isPlaying={isPlayingMusic}
            onToggleMusic={() => {
              const res = romanticMusic.toggle();
              setIsPlayingMusic(res);
            }}
            onOpenPersonalize={() => setPersonalizeOpen(true)}
          />

          {/* Hero Welcome & Relationship Live Timer */}
          <section style={{ paddingTop: '8.5rem', paddingBottom: '3rem', textAlign: 'center' }}>
            <RelationshipTimer
              specialDate={coupleData.specialDate}
              girlfriendName={coupleData.girlfriendName}
            />
          </section>

          {/* Section 3: Our Love Story Timeline */}
          <LoveStoryTimeline
            milestones={loveStoryMilestones}
          />

          {/* Section 4: Our Memories Photo Gallery */}
          <MemoriesGallery
            memories={memoryGallery}
            onOpenPersonalize={() => setPersonalizeOpen(true)}
          />

          {/* Section 5: Reasons Why I Love You */}
          <ReasonsLoveYou
            reasons={reasonsILoveYou}
          />

          {/* Section 6: A Personal Love Letter */}
          <LoveLetter
            customMessage={coupleData.loveLetterText}
            girlfriendName={coupleData.girlfriendName}
            boyfriendName={coupleData.boyfriendName}
          />

          {/* Section 7: Interactive Features & Mini-Games */}
          <InteractiveGames
            onSendKiss={handleSendKiss}
            kissCount={kissCount}
            girlfriendName={coupleData.girlfriendName}
          />

          {/* Section 8: Final Section – Forever & Always */}
          <ForeverSection
            girlfriendName={coupleData.girlfriendName}
            boyfriendName={coupleData.boyfriendName}
          />

          {/* Persistent Floating Audio Player Pill */}
          <AudioPlayer
            isPlaying={isPlayingMusic}
            setIsPlaying={setIsPlayingMusic}
          />

          {/* Personalization Modal */}
          <PersonalizeModal
            isOpen={personalizeOpen}
            onClose={() => setPersonalizeOpen(false)}
            coupleData={coupleData}
            onSave={handleSavePersonalize}
          />
        </motion.main>
      )}
    </div>
  );
}
