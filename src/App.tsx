import { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "motion/react";
import {
  Heart,
  Calendar,
  MapPin,
  Clock,
  Music,
  VolumeX,
  Sparkles,
  Phone,
  Flower2,
  Volume2,
  Moon,
  Sun
} from "lucide-react";
import { Toaster } from "sonner";
import { CountdownTimer } from "./components/CountdownTimer";
import { EventTimeline } from "./components/EventTimeline";
import { RSVPForm } from "./components/RSVPForm";
import { BlessingForm } from "./components/BlessingForm";
import { ImageWithFallback } from "./components/ImageWithFallback";
import { AdminPage } from "./components/AdminPage";

// Realistic falling rose petal component matching Hashmi & Zerlin structure in Gold/Ivory
function RealisticPetal({ size = 20, className = "" }: { size?: number; className?: string }) {
  const organicPetal = "M15 30C15 30 0 25 0 15C0 5 10 0 15 0C20 0 30 5 30 15C30 25 15 30 15 30Z";

  return (
    <motion.div
      animate={{
        rotateX: [0, 45, -45, 0],
        rotateY: [0, 180, 360],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ width: size, height: size }}
      className={className}
    >
      <svg width="100%" height="100%" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="petalGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#EADEC9" stopOpacity="0.75" />
          </radialGradient>
        </defs>
        <path
          d={organicPetal}
          fill="url(#petalGrad)"
          style={{ filter: "drop-shadow(0px 2px 2px rgba(212,175,55,0.1))" }}
        />
      </svg>
    </motion.div>
  );
}

// Laurel Corner Accent SVG
function LaurelCorner({ className = "" }: { className?: string }) {
  return (
    <svg className={`w-10 h-10 text-[#5A6344]/35 pointer-events-none select-none ${className}`} viewBox="0 0 100 100" fill="currentColor">
      <path d="M10 10 Q 50 20 90 90" stroke="#5A6344" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.3" />
      <path d="M25 18 C 18 12, 30 6, 35 12 Z" />
      <path d="M40 25 C 33 19, 45 13, 50 19 Z" />
      <path d="M55 35 C 48 29, 60 23, 65 29 Z" />
      <path d="M70 50 C 63 44, 75 38, 80 44 Z" />
    </svg>
  );
}

// Custom Laurel Wreath & White Rose Divider
function LaurelDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-6 opacity-85 select-none">
      <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#D4AF37]" />
      <svg className="w-8 h-6 text-[#5A6344] -scale-x-100" viewBox="0 0 100 40" fill="currentColor">
        <path d="M10 30 Q 30 20 90 10" stroke="#5A6344" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M25 24 C 20 18, 28 12, 33 18 Z" />
        <path d="M42 21 C 37 15, 45 9, 50 15 Z" />
        <path d="M59 18 C 54 12, 62 6, 67 12 Z" />
      </svg>
      {/* Rosebud representation */}
      <svg className="w-6 h-6 text-white" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="35" fill="#FFFDF9" stroke="#D4AF37" strokeWidth="2" />
        <path d="M50 22 C 38 28, 42 45, 50 45 C 58 45, 62 28, 50 22 Z" fill="#FFFFFF" stroke="#E6DFD3" strokeWidth="1" />
        <path d="M28 50 C 34 42, 45 46, 45 50 C 45 54, 34 58, 28 50 Z" fill="#FFFFFF" stroke="#E6DFD3" strokeWidth="1" />
        <path d="M50 78 C 62 72, 55 55, 50 55 C 45 55, 38 72, 50 78 Z" fill="#FFFFFF" stroke="#E6DFD3" strokeWidth="1" />
        <path d="M72 50 C 66 58, 55 54, 55 50 C 55 46, 66 42, 72 50 Z" fill="#FFFFFF" stroke="#E6DFD3" strokeWidth="1" />
        <circle cx="50" cy="50" r="10" fill="#FCFAF7" stroke="#D4AF37" strokeWidth="1.2" />
        <path d="M46 48 Q 50 42 54 48 Q 50 54 46 48 Z" fill="#F4E7C1" />
      </svg>
      <svg className="w-8 h-6 text-[#5A6344]" viewBox="0 0 100 40" fill="currentColor">
        <path d="M10 30 Q 30 20 90 10" stroke="#5A6344" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M25 24 C 20 18, 28 12, 33 18 Z" />
        <path d="M42 21 C 37 15, 45 9, 50 15 Z" />
        <path d="M59 18 C 54 12, 62 6, 67 12 Z" />
      </svg>
      <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#D4AF37]" />
    </div>
  );
}

export default function App() {
  if (typeof window !== 'undefined' && window.location.pathname === '/admin') {
    return <AdminPage />;
  }

  let guestName = null;
  if (typeof window !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search);
    guestName = urlParams.get("guest");
  }

  const [isFlapOpen, setIsFlapOpen] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 640px)");
    const updateSize = () => setIsSmallScreen(mediaQuery.matches);
    updateSize();
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", updateSize);
      return () => mediaQuery.removeEventListener("change", updateSize);
    }
    mediaQuery.addListener(updateSize);
    return () => mediaQuery.removeListener(updateSize);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPrefersReducedMotion(motionQuery.matches);
    updateMotion();
    if (typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", updateMotion);
      return () => motionQuery.removeEventListener("change", updateMotion);
    }
    motionQuery.addListener(updateMotion);
    return () => motionQuery.removeListener(updateMotion);
  }, []);

  const isIOS =
    typeof navigator !== "undefined" &&
    (/iP(hone|od|ad)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && (navigator as any).maxTouchPoints > 1));

  const reduceEffects = prefersReducedMotion || isIOS;

  const handleOpen = () => {
    setIsFlapOpen(true);
    // Unmute and play audio
    setIsMuted(false);
    if (audioRef.current) {
      audioRef.current.muted = false;
      audioRef.current.play().catch(() => { });
    }

    setTimeout(() => {
      setIsOpened(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1200);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35;

      // Add explicit ended listener as a fallback for some mobile browsers
      const handleEnded = () => {
        if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play().catch(() => { });
        }
      };

      audioRef.current.addEventListener('ended', handleEnded);

      return () => {
        if (audioRef.current) {
          audioRef.current.removeEventListener('ended', handleEnded);
        }
      };
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted;

    if (isMuted) {
      audio.pause();
      return;
    }

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => { });
    }
  }, [isMuted]);

  return (
    <div className={`min-h-screen bg-[#1D241E] text-[#2C302E] selection:bg-[#D4AF37]/20 overflow-x-hidden relative ${isDarkMode ? 'dark' : ''}`}>
      <Toaster position="top-center" />
      <audio ref={audioRef} src="/paulyudin-wedding-485932.mp3" loop preload="auto" />

      {/* Progress Scrollbar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-[#D4AF37] origin-left z-[1000]" style={{ scaleX }} />

      {/* Music Toggle Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsMuted((m) => !m)}
        className="fixed bottom-6 right-6 z-[500] w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#AA8220] text-white shadow-2xl flex items-center justify-center backdrop-blur-md border border-[#F4E7C1]/20"
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} className="animate-pulse" />}
      </motion.button>

      {/* Dark Mode Toggle Button */}
      {isOpened && (
        <motion.button
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0 }}
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="fixed top-6 right-6 z-[500] px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#AA8220] text-white shadow-xl flex items-center gap-2 font-serif text-sm uppercase tracking-wider hover:scale-105 transition-transform border border-[#F4E7C1]/20 backdrop-blur-md"
        >
          {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          <span className="hidden sm:inline">Dark Theme</span>
        </motion.button>
      )}

      {/* 1. ENVELOPE INITIAL OPENING SCREEN */}
      <AnimatePresence>
        {!isOpened && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, delay: 0.5 } }}
            className="fixed inset-0 z-[100] bg-gradient-to-br from-[#FFFDF9] via-[#FAF5E6] to-[#EADEC9] flex items-center justify-center p-6 overflow-hidden"
          >
            {/* User Requested Background Image */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <img
                src="/ChatGPT Image Jun 6, 2026, 02_45_08 AM.png"
                alt="Envelope Background"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-white/20" /> {/* Slight overlay to ensure text/envelope visibility */}
            </div>

            {/* Premium Gold/Ivory background enhancements */}
            <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none mix-blend-overlay" />
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-white/50 via-transparent to-[#D4AF37]/15 pointer-events-none" />
            <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.2),transparent_50%)] pointer-events-none" />
            <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(170,130,32,0.15),transparent_50%)] pointer-events-none" />

            {/* Wedding Title Header */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
              className="absolute top-12 md:top-24 left-0 right-0 text-center z-10 pointer-events-none"
            >
              <h1 className="serif text-5xl md:text-7xl text-[#4A5D4E] font-semibold tracking-[0.15em] drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)] select-none py-2">
                Sasidi & Dilshan
              </h1>
              <p className="mt-3 text-[13px] md:text-base uppercase tracking-[0.6em] text-[#8a5a19] font-bold drop-shadow-sm text-center">
                <span className="tracking-normal mr-2">3<sup className="lowercase">rd</sup></span> August 2026
              </p>
            </motion.div>

            {/* Rotating dashed geometric rings */}
            {!reduceEffects && (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] md:w-[90vw] md:h-[90vw] rounded-full border-2 border-[#D4AF37]/15 border-dashed pointer-events-none z-0 opacity-50"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] md:w-[70vw] md:h-[70vw] rounded-full border border-[#D4AF37]/15 pointer-events-none z-0 opacity-40 flex items-center justify-center p-8"
                >
                  <div className="w-full h-full rounded-full border-[0.5px] border-[#D4AF37]/5" />
                </motion.div>

                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute w-[80vw] md:w-[600px] h-[80vw] md:h-[600px] bg-[#D4AF37]/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none z-0"
                />
              </>
            )}

            {/* Ambient gradients */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
              <motion.div
                animate={{
                  x: ["-10%", "10%", "-10%"],
                  y: ["-5%", "5%", "-5%"],
                  opacity: [0.6, 0.9, 0.6],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-[30%] -left-[20%] w-[140%] h-[140%] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.3)_0%,transparent_60%)] blur-3xl mix-blend-color-dodge"
              />
              <motion.div
                animate={{
                  x: ["10%", "-10%", "10%"],
                  y: ["5%", "-5%", "5%"],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-[30%] -right-[20%] w-[140%] h-[140%] rounded-full bg-[radial-gradient(circle,rgba(234,222,201,0.5)_0%,transparent_60%)] blur-3xl mix-blend-screen"
              />

              {/* Falling leaves and sparks */}
              {!reduceEffects &&
                [...Array(40)].map((_, i) => (
                  <motion.div
                    key={`dust-${i}`}
                    className="absolute pointer-events-none"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -Math.random() * 500 - 300],
                      x: [0, (Math.random() - 0.5) * 200],
                      rotate: [0, Math.random() * 360],
                      opacity: [0, Math.random() * 0.5 + 0.2, 0],
                      scale: [0.5, Math.random() * 1 + 0.5, 0.5],
                    }}
                    transition={{
                      duration: 10 + Math.random() * 20,
                      repeat: Infinity,
                      delay: Math.random() * 10,
                      ease: "easeInOut",
                    }}
                  >
                    {i % 4 === 0 ? (
                      <Flower2 className="text-[#5A6344]/25 w-4 h-4 md:w-6 md:h-6" />
                    ) : (
                      <div
                        className="rounded-full shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                        style={{
                          backgroundColor: i % 2 === 0 ? "#D4AF37" : "#5A6344",
                          width: Math.random() * 6 + 2 + "px",
                          height: Math.random() * 6 + 2 + "px",
                          filter: `blur(${Math.random() * 1}px)`,
                        }}
                      />
                    )}
                  </motion.div>
                ))}

              {/* Falling petals and hearts */}
              {!reduceEffects &&
                [...Array(20)].map((_, i) => {
                  const isHeart = i % 2 === 0;
                  const size = isHeart ? Math.random() * 20 + 10 : Math.random() * 25 + 15;
                  return (
                    <motion.div
                      key={`loading-falling-${i}`}
                      className="absolute pointer-events-none z-10"
                      initial={{ top: "-10%", left: `${Math.random() * 100}%`, rotate: 0, opacity: 0 }}
                      animate={{
                        top: "110%",
                        left: [
                          `${Math.random() * 100}%`,
                          `${Math.random() * 100 + (Math.random() - 0.5) * 20}%`,
                          `${Math.random() * 100}%`,
                        ],
                        rotate: 360 * (Math.random() > 0.5 ? 1 : -1),
                        opacity: [0, 0.6, 0],
                      }}
                      transition={{
                        duration: 15 + Math.random() * 15,
                        repeat: Infinity,
                        delay: Math.random() * 10,
                        ease: "linear",
                      }}
                    >
                      {isHeart ? (
                        <Heart className="text-[#5A6344]/35" fill="currentColor" size={size} />
                      ) : (
                        <RealisticPetal size={size} />
                      )}
                    </motion.div>
                  );
                })}

              {/* Rising bokeh blurs */}
              {!reduceEffects &&
                [...Array(12)].map((_, i) => (
                  <motion.div
                    key={`bokeh-${i}`}
                    className="absolute rounded-full mix-blend-soft-light"
                    style={{
                      backgroundColor: i % 2 === 0 ? "#5A6344" : "#F4E7C1",
                      opacity: 0.3,
                      width: Math.random() * 150 + 100 + "px",
                      height: Math.random() * 150 + 100 + "px",
                      left: `${Math.random() * 100}%`,
                      bottom: `-20%`,
                      filter: `blur(${Math.random() * 20 + 30}px)`,
                    }}
                    animate={{
                      y: [0, -1200],
                      x: [(Math.random() - 0.5) * 400, (Math.random() - 0.5) * 400],
                      opacity: [0, 0.4, 0],
                    }}
                    transition={{
                      duration: 25 + Math.random() * 35,
                      repeat: Infinity,
                      delay: Math.random() * 20,
                      ease: "linear",
                    }}
                  />
                ))}
            </div>

            {/* Closed Envelope */}
            <motion.div
              layoutId="envelope-box"
              style={{ perspective: 1500 }}
              animate={!reduceEffects && !isFlapOpen ? { y: [0, -10, 0] } : {}}
              transition={!reduceEffects ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
              className="relative w-full max-w-2xl h-80 md:h-[450px] rounded-[2.25rem] shadow-[0_34px_80px_-22px_rgba(0,0,0,0.55)] flex flex-col items-center justify-center z-10 overflow-hidden"
            >
              {/* Premium Envelope Background Material (Gold/Ivory Theme) */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5] via-[#FCFAF7] to-[#EAE0D0]" />
              <div className="absolute inset-0 opacity-25 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/16 via-transparent to-[#8a5a19]/25 pointer-events-none" />
              <div className="absolute inset-[10px] rounded-[1.8rem] border border-[#D4AF37]/35 pointer-events-none" />
              <div className="absolute inset-[16px] rounded-[1.55rem] border border-[#5A6344]/15 pointer-events-none" />

              {!reduceEffects && (
                <motion.div
                  animate={{ opacity: [0.18, 0.32, 0.18], scale: [1, 1.04, 1] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-20 left-1/2 -translate-x-1/2 w-[520px] h-[260px] bg-white/15 blur-3xl rounded-full pointer-events-none"
                />
              )}

              {/* Text was here but moved to top flap */}

              {/* Envelope pocket back flaps */}
              <div className="absolute bottom-0 left-0 right-0 h-[65%] bg-white/5 clip-path-envelope-bottom pointer-events-none rounded-b-[2rem]" />
              <div className="absolute bottom-0 left-0 right-0 h-[65%] bg-gradient-to-t from-[#8a5a19]/35 via-[#8a5a19]/10 to-transparent clip-path-envelope-bottom pointer-events-none rounded-b-[2rem]" />

              {/* Top Flap */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={{ rotateX: isFlapOpen ? 180 : 0, opacity: isFlapOpen ? 0 : 1 }}
                transition={{ duration: 1, ease: [0.3, 0.1, 0.2, 1] }}
                style={{ transformOrigin: "top", backfaceVisibility: "hidden" }}
                className="absolute top-0 left-0 right-0 h-[55%] drop-shadow-2xl z-20 rounded-t-[2.25rem] clip-path-envelope flex flex-col items-center justify-start overflow-hidden pt-6 pointer-events-none"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5] to-[#EAE0D0] z-0" />
                <div className="absolute inset-0 opacity-22 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] pointer-events-none z-0" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/18 via-transparent to-[#8a5a19]/25 z-0" />
                <div className="absolute top-0 left-0 right-0 h-px bg-white/25 z-0" />

                {/* Text on Top Flap */}
                <div className="relative z-10 flex flex-col items-center space-y-2 md:space-y-3 mt-2 md:mt-4">
                  <span className="serif text-[#4A5D4E]/80 text-sm md:text-2xl tracking-[0.4em] uppercase text-center px-4 drop-shadow-sm">
                    The Invitation
                  </span>
                  <div className="w-8 md:w-12 h-px bg-[#D4AF37]/60" />
                </div>
              </motion.div>

              {/* Interactive Seal Button with Heart matching Hashmi & Zerlin system */}
              {!isFlapOpen && (
                <motion.div
                  initial={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 z-30 flex flex-col items-center justify-center cursor-pointer pointer-events-auto"
                  onClick={handleOpen}
                >
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={!reduceEffects ? { repeat: Infinity, duration: 3, ease: "easeInOut" } : { duration: 0 }}
                    className="flex flex-col items-center gap-4 mt-8 md:mt-12 group"
                  >
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full shadow-[0_18px_50px_-18px_rgba(0,0,0,0.65)] flex items-center justify-center relative group-hover:scale-105 transition-transform duration-500 bg-[#FCFAF7]/10 border border-white/30 p-1.5 backdrop-blur-md">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/14 via-transparent to-[#8a5a19]/25 pointer-events-none" />

                      {/* Inner gold seal with Heart in center */}
                      <div className="w-full h-full rounded-full bg-gradient-to-br from-[#dfbf6c] to-[#8a5a19] shadow-[inset_0_-8px_18px_rgba(0,0,0,0.28),0_8px_18px_rgba(138,90,25,0.22)] flex items-center justify-center border border-white/14 relative overflow-hidden">
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-20 h-12 bg-white/25 blur-2xl rounded-full" />
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.35)_0%,transparent_55%)]" />

                        {/* Seal Heart matching the original requested shape */}
                        <Heart className="relative text-white/90 w-10 h-10 md:w-14 md:h-14 drop-shadow-md mt-1" fill="currentColor" />
                      </div>
                    </div>

                    <motion.div
                      animate={!reduceEffects ? { y: [0, 5, 0] } : { y: 0 }}
                      transition={!reduceEffects ? { repeat: Infinity, duration: 2, ease: "easeInOut" } : { duration: 0 }}
                    >
                      <p className="serif text-white/75 tracking-[0.32em] uppercase text-[10px] md:text-xs whitespace-nowrap">
                        Tap to break seal
                      </p>
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* VELVET GREEN TEXTURED BACKGROUND AND PARTICLES BEHIND UNROLLED SCROLL */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#1D241E]" />
        {/* Soft gold backdrop light */}
        <div className="absolute top-[10%] left-[20%] w-[80vw] md:w-[600px] h-[80vw] md:h-[600px] bg-[#D4AF37]/5 rounded-full blur-[100px]" />

        {/* Gentle background leaf dust particles floating while scrolling */}
        {!reduceEffects && (
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={`bg-leaf-${i}`}
                className="absolute pointer-events-none opacity-20"
                style={{
                  left: `${(i * 7) % 100}%`,
                  top: `${(i * 13) % 100}%`,
                }}
                animate={{
                  y: [-100, window.innerHeight + 100],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 25 + (i % 5) * 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <span className="text-[#5A6344] text-sm opacity-50">🌿</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* 2. DRAPED DOWN CONTINUOUS PARCHMENT SCROLL */}
      {isOpened && (
        <motion.main
          initial={{ scaleY: 0.05, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="origin-top max-w-4xl w-full mx-auto my-6 sm:my-16 bg-[#FCFAF7] dark:bg-[#1a1c1a] scroll-double-border relative shadow-[0_30px_80px_rgba(0,0,0,0.6)] z-10 px-4 sm:px-12 md:px-20 py-20 md:py-28 transition-colors duration-500"
        >
          <div className="absolute inset-0 paper-texture pointer-events-none dark:opacity-5" />

          {/* Top Scroll Roller Accent */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%+32px)] h-6 rounded-full bg-gradient-to-b from-[#8a5a19] via-[#dfbf6c] to-[#8a5a19] shadow-lg z-20 flex justify-between items-center px-1">
            <div className="w-5 h-8 rounded-sm bg-gradient-to-r from-[#AA8220] via-[#D4AF37] to-[#AA8220] shadow" />
            <div className="w-5 h-8 rounded-sm bg-gradient-to-l from-[#AA8220] via-[#D4AF37] to-[#AA8220] shadow" />
          </div>

          {/* Bottom Scroll Roller Accent */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[calc(100%+32px)] h-6 rounded-full bg-gradient-to-b from-[#8a5a19] via-[#dfbf6c] to-[#8a5a19] shadow-lg z-20 flex justify-between items-center px-1">
            <div className="w-5 h-8 rounded-sm bg-gradient-to-r from-[#AA8220] via-[#D4AF37] to-[#AA8220] shadow" />
            <div className="w-5 h-8 rounded-sm bg-gradient-to-l from-[#AA8220] via-[#D4AF37] to-[#AA8220] shadow" />
          </div>

          {/* Scroll Corner Accents */}
          <LaurelCorner className="absolute top-4 left-4 rotate-0 opacity-60" />
          <LaurelCorner className="absolute top-4 right-4 rotate-90 opacity-60" />
          <LaurelCorner className="absolute bottom-4 left-4 -rotate-90 opacity-60" />
          <LaurelCorner className="absolute bottom-4 right-4 rotate-180 opacity-60" />

          {/* Inner details fade in gracefully once scroll completely unrolls */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.5, ease: "easeOut" }}
            className="relative z-10 w-full"
          >
            {/* HERO / INTRO SECTION */}
            <section className="relative text-center min-h-[100svh] sm:min-h-0 flex flex-col items-center justify-center overflow-hidden -mx-4 sm:mx-0 -mt-20 pt-20 sm:-mt-0 sm:pt-12">
              {/* Mobile background image */}
              <div className="absolute inset-0 z-0 sm:hidden pointer-events-none">
                <img
                  src="/ChatGPT Image Jun 5, 2026, 10_25_24 PM.png"
                  alt="Hero Mobile Background"
                  className="w-full h-full object-cover animate-fade-in"
                />
              </div>

              {/* Premium frosted glass container on mobile removed per request to show full background */}
              <div className="relative z-10 w-full px-4 sm:px-0 flex flex-col items-center">


                <div className="text-[#D4AF37] dark:text-[#D4AF37] text-sm sm:text-sm tracking-[0.5em] font-serif mb-2 uppercase font-medium mt-[-1rem] sm:mt-[-2rem] transition-colors duration-500">
                  Promise Of Love
                </div>

                {/* Names */}
                <h1 className="text-6xl sm:text-7xl md:text-8xl font-serif text-[#4A5D4E] dark:text-[#FDFBF7] mb-2 leading-tight select-none drop-shadow-sm transition-colors duration-500">
                  Sasidi
                  <motion.span
                    className="block sm:inline-block mx-4 text-[#D4AF37] dark:text-[#D4AF37] font-script font-light text-5xl sm:text-inherit my-1 sm:my-0"
                    animate={{ rotate: [0, 4, -4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    &
                  </motion.span>
                  Dilshan
                </h1>

                {/* Parents / Families Info */}
                <div className="text-sm sm:text-base text-[#5A6344] dark:text-[#EADEC9] font-serif mb-4 uppercase tracking-widest leading-relaxed max-w-xl mx-auto px-4 sm:px-6 border-t border-b border-[#D4AF37]/30 dark:border-[#D4AF37]/30 py-3 transition-colors duration-500">
                  Beloved daughter of Late Mr. Jayantha Fonseka and Mrs. Suranga De silva <br className="hidden sm:block" />
                  <span className="block my-1 sm:hidden text-[#D4AF37] dark:text-[#D4AF37]">~</span>
                  Together with Beloved son of Mr. Dudley Jayathissa Perera & Mrs. Chandrika Shriyani
                </div>

                <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 font-serif mt-6 mb-2 italic max-w-md mx-auto px-4 leading-relaxed transition-colors duration-500">
                  Cordially invite
                </p>

                {guestName ? (
                  <div className="text-2xl sm:text-3xl font-serif text-[#4A5D4E] dark:text-[#FDFBF7] my-3 font-bold tracking-widest drop-shadow-sm px-4 border-b border-[#D4AF37]/40 dark:border-[#D4AF37]/40 pb-2 inline-block min-w-[200px] transition-colors duration-500">
                    {guestName}
                  </div>
                ) : (
                  <div className="text-2xl sm:text-3xl font-serif text-[#4A5D4E]/30 dark:text-[#FDFBF7]/40 my-3 font-bold tracking-widest drop-shadow-sm px-4 border-b border-[#D4AF37]/40 dark:border-[#D4AF37]/40 pb-2 inline-block min-w-[200px] transition-colors duration-500">
                    [Guest Name]
                  </div>
                )}

                <div className="text-lg sm:text-xl text-[#4A5D4E] dark:text-[#FDFBF7] font-serif max-w-lg mx-auto px-4 font-medium flex flex-col items-center mt-0 sm:mt-2 transition-colors duration-500">
                  <span className="mb-1 sm:mb-4 text-base sm:text-lg text-gray-700 dark:text-gray-300 italic tracking-normal transition-colors duration-500">to the Wedding Celebration on</span>
                  <div className="px-6 py-2 border border-[#D4AF37]/40 dark:border-[#D4AF37]/40 rounded-full bg-[#D4AF37]/5 dark:bg-[#D4AF37]/10 shadow-inner -mt-1 sm:mt-0 transition-colors duration-500">
                    <span className="block text-[#D4AF37] dark:text-[#D4AF37] font-bold tracking-wider uppercase text-lg sm:text-xl text-center">
                      Monday <span className="tracking-normal mx-1">3<sup className="lowercase">rd</sup></span> August 2026
                    </span>
                    <span className="block text-[#5A6344] dark:text-[#EADEC9] font-bold tracking-widest text-base uppercase transition-colors duration-500">
                      At 11 <span className="lowercase">am</span>
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <LaurelDivider />

            {/* STORY / STORY PANEL */}
            <section className="py-10 text-center max-w-2xl mx-auto px-2">
              <h2 className="text-3xl sm:text-4xl font-serif text-[#4A5D4E] mb-6 tracking-widest">
                Two hearts one beautiful journey
              </h2>

              <div className="space-y-6 text-base sm:text-lg text-gray-700 leading-relaxed font-serif italic">
                <p>
                  "As we embark on this adventure of love, understanding, & lifelong companionship, we seek your presence & blessings."
                </p>
                <p>
                  "May our union be blessed with happiness, harmony, good health & prosperity as we walk hand in hand through life's many seasons."
                </p>
              </div>
            </section>

            <LaurelDivider />

            {/* COUNTDOWN TIMER SECTION */}
            <section className="py-10 text-center">
              <h2 className="text-3xl sm:text-4xl font-serif text-[#4A5D4E] mb-4 uppercase tracking-widest">
                Counting Down
              </h2>
              <p className="text-sm sm:text-base text-[#5A6344] font-serif tracking-wider uppercase mb-8">
                Until our marriage
              </p>
              <CountdownTimer />
            </section>

            <LaurelDivider />

            {/* EVENT DETAILS CARD GRID */}
            <section className="py-12 sm:py-16 bg-[#4A5D4E] rounded-none shadow-2xl my-10 -mx-4 sm:-mx-12 md:-mx-20 border-y border-[#D4AF37]/20 relative overflow-hidden">
              <h2 className="text-3xl sm:text-4xl font-serif text-[#F4E7C1] text-center mb-10 uppercase tracking-widest drop-shadow-md">
                Wedding Details
              </h2>

              <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto px-5 sm:px-8">
                {/* Date */}
                <div className="bg-[#FCFAF7] shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-2xl p-6 border border-[#D4AF37]/30 text-center flex flex-col items-center justify-center transform hover:scale-[1.02] transition-transform">
                  <div className="w-12 h-12 mb-4 rounded-full bg-[#FCFAF7] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif text-[#4A5D4E] mb-2 uppercase tracking-wider">Date</h3>
                  <p className="text-lg text-gray-700 font-serif font-bold">August 03, 2026</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Monday</p>
                </div>

                {/* Time */}
                <div className="bg-[#FCFAF7] shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-2xl p-6 border border-[#D4AF37]/30 text-center flex flex-col items-center justify-center transform hover:scale-[1.02] transition-transform">
                  <div className="w-12 h-12 mb-4 rounded-full bg-[#FCFAF7] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif text-[#4A5D4E] mb-2 uppercase tracking-wider">Time</h3>
                  <p className="text-lg text-gray-700 font-serif font-bold">11:00 am - 3:30 pm</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Ceremony & Banquet</p>
                </div>

                {/* Venue */}
                <div className="bg-[#FCFAF7] shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-2xl p-6 border border-[#D4AF37]/30 text-center flex flex-col items-center justify-center transform hover:scale-[1.02] transition-transform">
                  <div className="w-12 h-12 mb-4 rounded-full bg-[#FCFAF7] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif text-[#4A5D4E] mb-2 uppercase tracking-wider">Venue</h3>
                  <p className="text-base text-gray-700 font-serif font-bold leading-tight">Royal Palms Beach Hotel</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Abrew Road, Kalutara</p>
                </div>
              </div>
            </section>

            <LaurelDivider />

            {/* EVENT TIMELINE SECTION */}
            <section id="timeline" className="py-12 sm:py-16 bg-[#4A5D4E] rounded-none shadow-2xl my-10 -mx-4 sm:-mx-12 md:-mx-20 border-y border-[#D4AF37]/20 relative overflow-hidden">
              <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-serif text-[#F4E7C1] mb-3 uppercase tracking-widest drop-shadow-md">
                  Event Timeline
                </h2>
                <p className="text-xs sm:text-sm text-[#D4AF37] font-serif tracking-[0.25em] uppercase font-bold">
                  Poruwa Ceremony At 11.00 <span className="lowercase">am</span>
                </p>
              </div>
              <EventTimeline />
            </section>

            <LaurelDivider />

            {/* LOCATION / GOOGLE MAPS SECTION */}
            <section className="py-10 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-serif text-[#4A5D4E] text-center mb-8 uppercase tracking-widest">
                Location
              </h2>

              <div className="bg-white/80 rounded-2xl overflow-hidden shadow-lg border border-[#D4AF37]/30">
                {/* Map illustration */}
                <div className="relative bg-[#FAF6EE] py-16 flex flex-col items-center justify-center gap-4 border-b border-[#D4AF37]/20">
                  <div className="absolute inset-0 opacity-5 pointer-events-none z-0"
                    style={{
                      backgroundImage: 'linear-gradient(#4A5D4E 1px, transparent 1px), linear-gradient(90deg, #4A5D4E 1px, transparent 1px)',
                      backgroundSize: '30px 30px'
                    }}
                  />
                  <div className="relative flex items-center justify-center z-10">
                    <motion.div
                      animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                      className="absolute w-20 h-20 rounded-full bg-[#D4AF37]/20"
                    />
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#AA8220] flex items-center justify-center shadow-md">
                      <MapPin className="w-6 h-6 text-white" fill="white" />
                    </div>
                  </div>
                  <p className="relative z-10 text-[#4A5D4E] font-serif text-lg font-bold uppercase tracking-wider mt-1 px-4 text-center">
                    Royal Palms Beach Hotel
                  </p>
                  <p className="relative z-10 text-gray-500 text-xs uppercase tracking-widest">
                    Abrew Road, Kalutara
                  </p>
                  <a
                    href="https://maps.app.goo.gl/g2qGBFeeCT57AHwJA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 mt-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#AA8220] text-white font-serif text-xs tracking-wider uppercase shadow hover:scale-105 transition-transform"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    Open in Google Maps
                  </a>
                </div>

                {/* Direct info & contacts */}
                <div className="p-6 text-center font-serif">
                  <div className="flex flex-wrap justify-center gap-6 text-sm mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="w-4 h-4 text-[#D4AF37]" />
                      <span>Hotel Desk: +94 34 2 228113</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <LaurelDivider />

            {/* RSVP SECTION */}
            <section id="rsvp" className="py-10">
              <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-serif text-[#4A5D4E] mb-3 uppercase tracking-widest">
                  RSVP
                </h2>
                <p className="text-sm text-[#5A6344] font-serif tracking-wider uppercase">
                  Kindly RSVP before July 10th
                </p>
              </div>
              <RSVPForm defaultName={guestName || undefined} />
            </section>

            <LaurelDivider />

            {/* BLESSINGS / GUEST MESSAGE BOOK */}
            <section className="py-10">
              <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-serif text-[#4A5D4E] mb-3 uppercase tracking-widest">
                  Wishes & Blessings
                </h2>
                <p className="text-sm text-[#5A6344] font-serif tracking-wider uppercase">
                  Share your blessings and messages with us
                </p>
              </div>
              <BlessingForm />
            </section>

            <LaurelDivider />

            {/* FOOTER */}
            <footer className="text-center pt-8 pb-4">
              <div className="mb-4">
                <Sparkles className="w-6 h-6 text-[#D4AF37] mx-auto animate-pulse" />
              </div>
              <p className="text-xl font-serif text-[#4A5D4E] max-w-md mx-auto italic leading-relaxed px-4">
                "We would be deeply honored to celebrate this sacred moment of our lives with you."
              </p>

              <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto my-6" />

              <div className="text-2xl font-serif text-[#4A5D4E] tracking-[0.2em] uppercase select-none font-medium">
                Sasidi & Dilshan
              </div>
              <p className="text-gray-500 font-serif tracking-widest text-[10px] sm:text-xs uppercase mt-2">
                Monday, August 03, 2026 • 11:00 <span className="lowercase">am</span> - 3:30 <span className="lowercase">pm</span> • Royal Palms Beach Hotel, Kalutara
              </p>
            </footer>
          </motion.div>
        </motion.main>
      )}
    </div>
  );
}