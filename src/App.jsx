import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Calendar, 
  Sparkles, 
  Heart, 
  Star,
  Music,
  Cake,
  PartyPopper,
  Cloud,
  Moon,
  Sun,
  Baby
} from 'lucide-react';
import './index.css';
import charactersImg from './assets/characters_transparent.png';
import nyrahImg from './assets/nyrah_main.png';
import nyrahSmallImg from './assets/nyrah.png';

const Particle = ({ x, y, id, onComplete }) => {
  const emojis = ['🌟', '💖', '🎈', '✨', '🎂', '🍉', '🍼', '🦷'];
  const emoji = emojis[Math.floor(Math.random() * emojis.length)];
  
  return (
    <motion.div
      initial={{ opacity: 1, x: x - 20, y: y - 20, scale: 0 }}
      animate={{ 
        opacity: 0, 
        y: y - 200, 
        x: x + (Math.random() - 0.5) * 200,
        scale: 2.5,
        rotate: Math.random() * 720 
      }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      onAnimationComplete={() => onComplete(id)}
      className="click-particle"
      style={{ filter: 'drop-shadow(0 5px 10px rgba(0,0,0,0.2))' }}
    >
      {emoji}
    </motion.div>
  );
};

const Splash = ({ onComplete }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div 
      className="splash-container bg-dots"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.2, filter: "blur(20px)" }}
      transition={{ duration: 1.2 }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        className="w-full flex flex-col items-center justify-center"
      >
        <motion.div
           animate={{ 
             y: [-10, 10, -10],
             rotate: [-1, 1, -1]
           }}
           transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
           className="relative"
        >
          <img 
            src={charactersImg} 
            alt="Cocomelon Characters" 
            className="splash-logo"
            onLoad={() => setIsLoaded(true)}
            style={{ 
              backgroundColor: 'transparent',
              imageRendering: 'auto'
            }}
          />
          {isLoaded && (
            <>
              <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute top-0 right-0 text-yellow-300"><Sparkles /></motion.div>
              <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 1 }} className="absolute bottom-0 left-0 text-white"><Sparkles /></motion.div>
            </>
          )}
        </motion.div>

        {isLoaded && (
          <>
            <div className="space-y-4 mb-16 mt-8 text-center">
              <h2 className="text-5xl md:text-7xl text-white drop-shadow-lg malayalam font-black">
                എല്ലാവർക്കും സ്വാഗതം!
              </h2>
              <h3 className="text-xl md:text-3xl text-white opacity-95 font-black tracking-[0.2em] uppercase">
                Nyrah's First Birthday
              </h3>
            </div>

            <motion.button 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              whileHover={{ scale: 1.15, rotate: [0, -2, 2, 0] }}
              whileTap={{ scale: 0.9 }}
              onClick={onComplete}
              className="btn-rainbow mt-24 relative z-10"
            >
              ENTER THE MAGIC! 🧁✨
            </motion.button>
          </>
        )}
      </motion.div>
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </motion.div>
  );
};

const BackgroundEffects = () => {
  const items = [
    { Icon: Cloud, color: 'white', size: 100, top: '15%', duration: 45, delay: 0 },
    { Icon: Music, color: 'var(--cocomelon-yellow)', size: 60, top: '35%', duration: 38, delay: 7 },
    { Icon: PartyPopper, color: 'var(--cocomelon-red)', size: 70, top: '55%', duration: 32, delay: 12 },
    { Icon: Star, color: 'var(--cocomelon-pink)', size: 50, top: '75%', duration: 50, delay: 3 },
    { Icon: Heart, color: 'var(--cocomelon-purple)', size: 60, top: '5%', duration: 55, delay: 20 },
    { Icon: Baby, color: 'var(--cocomelon-blue)', size: 50, top: '85%', duration: 28, delay: 25 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {items.map((item, i) => (
        <div 
          key={i} 
          className="bg-decor" 
          style={{ 
            top: item.top, 
            animationDuration: `${item.duration}s`, 
            animationDelay: `${item.delay}s`,
            color: item.color
          }}
        >
          <item.Icon size={item.size} strokeWidth={1} />
        </div>
      ))}
    </div>
  );
};

const App = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [particles, setParticles] = useState([]);

  const handleClick = useCallback((e) => {
    const newParticles = Array.from({ length: 5 }).map((_, i) => ({
      x: e.clientX,
      y: e.clientY,
      id: `${Date.now()}-${i}`
    }));
    setParticles(prev => [...prev, ...newParticles]);
  }, []);

  const removeParticle = useCallback((id) => {
    setParticles(prev => prev.filter(p => p.id !== id));
  }, []);

  return (
    <div className="bg-dots min-h-screen relative overflow-x-hidden" onClick={handleClick}>
      <AnimatePresence>
        {showSplash && <Splash onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      <BackgroundEffects />
      
      {/* Particles Layer */}
      {particles.map(p => (
        <Particle key={p.id} {...p} onComplete={removeParticle} />
      ))}

      {/* Moving Header Bar */}
      <div className="fixed-marquee overflow-hidden">
        <motion.div 
          className="marquee-content"
          animate={{ x: [-1000, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="marquee-item">
               Celebrating Thankkam • 28th March • Kumbalangy • Nyrah Turns One • Join the Fun! 🍉🌈
            </span>
          ))}
        </motion.div>
      </div>

      {/* Hero Section */}
      <main className="section-coco flex flex-col items-center justify-center text-center relative z-10 px-4">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "backOut" }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="relative inline-block mb-12">
             <motion.div
               animate={{ rotate: [-2, 2, -2], scale: [1, 1.03, 1] }}
               transition={{ duration: 12, repeat: Infinity }}
               className="relative z-10 w-[280px] h-[280px] md:w-[500px] md:h-[500px] rounded-full border-[15px] md:border-[25px] border-cocomelon-yellow overflow-hidden shadow-2xl mx-auto ring-8 ring-white/30"
             >
                <img src={nyrahImg} alt="Nyrah" className="w-full h-full object-cover" />
             </motion.div>
             
             {/* Decorative Elements */}
             <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 45, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute -top-10 -right-10 text-cocomelon-red drop-shadow-xl"><Star fill="currentColor" size={window.innerWidth < 768 ? 60 : 100} /></motion.div>
             <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, -45, 0] }} transition={{ repeat: Infinity, duration: 5, delay: 1 }} className="absolute -bottom-10 -left-10 text-cocomelon-blue drop-shadow-xl"><Heart fill="currentColor" size={window.innerWidth < 768 ? 60 : 100} /></motion.div>
             
          </div>

          <h1 className="text-6xl md:text-9xl text-cocomelon-blue mb-2 drop-shadow-2xl leading-none font-black italic">
            Nyrah's
          </h1>
          <h2 className="text-4xl md:text-7xl text-cocomelon-red mb-10 malayalam drop-shadow-2xl font-black">
             ഞങ്ങളുടെ തങ്കം (Thankkam)
          </h2>
          
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="inline-block bg-cocomelon-green text-white px-12 md:px-20 py-5 md:py-8 rounded-full font-black text-3xl md:text-5xl shadow-2xl border-8 border-white animate-pulse mb-20 md:mb-32"
          >
            TURNS ONE! 🧁🎂
          </motion.div>
        </motion.div>
      </main>

      {/* Info Sections Container */}
      <div className="max-w-5xl mx-auto px-4 pb-32 relative z-20">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="coco-card"
        >
          <div className="flex flex-col md:flex-row items-center gap-10">
             <motion.div 
               animate={{ rotateY: [0, 360] }}
               transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
               className="p-10 bg-cocomelon-yellow rounded-full text-cocomelon-blue shadow-2xl border-6 border-white"
             >
                <Calendar size={80} />
             </motion.div>
             <div className="text-center md:text-left">
                <h3 className="text-4xl md:text-5xl text-cocomelon-red malayalam mb-2">മാർച്ച് 28-ന് വരുമല്ലോ!</h3>
                <p className="text-3xl md:text-5xl font-black text-cocomelon-blue">Saturday, 28th March</p>
                <p className="text-xl md:text-2xl font-black text-cocomelon-green mt-2 tracking-widest uppercase">7:00 PM onwards</p>
             </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="coco-card coco-card-blue text-center"
        >
          <h3 className="text-4xl md:text-5xl text-cocomelon-purple mb-8 font-black uppercase">Kumbalangy Blue Waves 🌊</h3>
          <p className="text-xl md:text-3xl font-bold text-white bg-cocomelon-blue p-6 rounded-3xl mb-16 shadow-inner">
            Dinner & Celebration by the Backwaters
          </p>
          <a 
            href="https://maps.app.goo.gl/p5kNMatsM9UT7wjU6" 
            target="_blank" 
            rel="noreferrer"
            className="btn-rainbow mt-24 py-8 px-12 text-3xl relative z-10"
          >
             <motion.span
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
             >
                OPEN IN MAPS 📍
             </motion.span>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
           <motion.div 
              whileHover={{ scale: 1.05 }}
              className="coco-card coco-card-yellow text-center"
           >
              <h3 className="text-3xl mb-4 font-black text-cocomelon-red uppercase">2 Little Teeth!</h3>
              <div className="text-9xl py-6 filter drop-shadow-xl animate-bounce">🦷🦷</div>
              <p className="malayalam text-2xl font-black opacity-80">രണ്ടു പല്ലുകൾ വന്നു!</p>
           </motion.div>

           <motion.div 
              whileHover={{ scale: 1.05 }}
              className="coco-card coco-card-green text-center"
           >
              <h3 className="text-3xl mb-4 font-black text-white uppercase">Sister Jaani</h3>
              <div className="py-8"><Heart size={120} className="text-cocomelon-red mx-auto drop-shadow-2xl" fill="currentColor" /></div>
              <p className="malayalam text-2xl font-black text-white bg-cocomelon-purple px-6 py-3 rounded-full inline-block">ജാനി ചേച്ചിയുടെ ചക്കരവാവ</p>
           </motion.div>
        </div>
      </div>

      {/* Final RSVP */}
      <footer className="bg-cocomelon-blue py-32 text-center text-white relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative z-10 px-8"
          >
            <h2 className="text-6xl md:text-8xl mb-10 malayalam font-black drop-shadow-2xl">വരില്ലേ ഞങ്ങളെ കാണാൻ?</h2>
            
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="inline-block bg-white p-12 rounded-[50px] text-cocomelon-blue shadow-2xl border-[15px] border-cocomelon-yellow"
            >
               <p className="text-xl font-black mb-6 text-cocomelon-red uppercase tracking-widest">Call or WhatsApp us!</p>
               <a href="tel:+919141109785" className="text-4xl md:text-7xl font-black flex items-center justify-center gap-6 text-cocomelon-blue no-underline">
                 <Phone size={64} fill="currentColor" /> +91 9141109785
               </a>
            </motion.div>
          </motion.div>
          
          <div className="mt-24 text-sm font-black tracking-[1em] opacity-30 uppercase">
             Love from Thankkam (Nyrah)
          </div>
      </footer>

      <img 
        src={nyrahSmallImg} 
        alt="Baby Nyrah" 
        style={{
          position: 'fixed',
          bottom: '0',
          left: '0',
          width: 'clamp(80px, 20vw, 130px)',
          height: 'auto',
          zIndex: 1000000,
          pointerEvents: 'none',
          filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.5))'
        }}
      />
    </div>
  );
};

export default App;
