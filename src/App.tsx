import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Volume2, VolumeX, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';
import MainCanvas from './components/MainCanvas';
import Timeline from './components/Timeline';
import styles from './App.module.css';

const App = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // We could add an actual Audio file here, keeping it as a stub with dummy src for now, 
    // or just play a silent sound / fallback.
    audioRef.current = new Audio('https://cdn.pixabay.com/download/audio/2022/05/16/audio_f83031dd7d.mp3?filename=soft-ambient-115305.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;
  }, []);

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0b2b1a', '#d4af37', '#8b1c1c']
    });
    setShowModal(true);
  };

  return (
    <>
      <div className={styles.navbar}>
        <div className={styles.logo}>Zohaib's Day</div>
        <button className="music-toggle" onClick={toggleMusic}>
          {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
        </button>
      </div>

      <div className={styles.canvasContainer}>
        <MainCanvas />
      </div>

      <div className={styles.htmlContent}>
        {/* Hero Section */}
        <section className={`section-full ${styles.heroSection}`}>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={`glass-panel ${styles.heroCard}`}
          >
            <h1 className="text-gold">Happy Birthday</h1>
            <h2>Zohaib 🎉</h2>
            <p className={styles.subtext}>
              May the beauty of Swat Valley and the richness of our culture surround you today and always.
            </p>
            <motion.div className={styles.scrollIndicator} animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <span>Scroll to View Journey</span>
              <div className={styles.mouse}>
                <div className={styles.wheel}></div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Parallax Spacer for Gallery */}
        <section className={styles.gallerySpacer}>
          <div className={styles.galleryHint}>
            <p className="glass-panel" style={{ padding: '1rem' }}>Rotate the wheel to explore memories</p>
          </div>
        </section>

        {/* Timeline Section */}
        <Timeline />

        {/* Final Touch Section */}
        <section className={`section-full ${styles.finalSection}`}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className={`glass-panel ${styles.giftCard} glow-effect`}
          >
            <h3>A Special Gift For You</h3>
            <p>Wishing you endless joy, prosperity, and beautiful moments ahead.</p>
            <button className="btn-primary" onClick={triggerConfetti} style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '2rem auto 0' }}>
              <Gift size={20} /> Open Gift
            </button>
          </motion.div>
        </section>
      </div>

      {/* Birthday Modal */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h2 className="text-gold">Happy Birthday Zohaib!</h2>
            <p>Thank you for being amazing! Wishing you the happiest of days.</p>
            <button className="btn-primary" onClick={() => setShowModal(false)} style={{ marginTop: '1rem' }}>Close</button>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
