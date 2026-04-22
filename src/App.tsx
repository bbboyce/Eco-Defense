import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { 
  BINS, GUARDIAN_LEVELS,
  getRandomTrashArray, 
} from './data';
import type { TrashItemData, Category } from './data';
import { playSound } from './utils';
import './App.css';

const PATH_X = ["10%", "80%", "80%", "20%", "20%", "80%"];
const PATH_Y = ["10%", "10%", "50%", "50%", "90%", "90%"];

// Fixed placement for the 4 towers (bins)
const TOWER_COORDS = [
  { left: "45%", top: "30%" }, // Center-top
  { left: "45%", top: "70%" }, // Center-bottom
  { left: "12%", top: "70%" }, // Left-bottom
  { left: "88%", top: "30%" }  // Right-top
];

export interface ActiveTrash extends TrashItemData {
  spawnId: string;
}

const WalkingTrash = ({ 
  item, 
  onDrag, 
  onDrop,
  onReachEnd,
}: { 
  item: ActiveTrash; 
  onDrag: (info: PanInfo) => void;
  onDrop: (item: ActiveTrash, info: PanInfo) => void;
  onReachEnd: (id: string) => void;
}) => {
  return (
    <motion.div
      className="walking-trash"
      drag
      dragMomentum={false}
      onDrag={(_, info) => onDrag(info)}
      onDragEnd={(_, info) => onDrop(item, info)}
      initial={{ left: PATH_X[0], top: PATH_Y[0], scale: 0 }}
      animate={{ 
        left: PATH_X, 
        top: PATH_Y, 
        scale: 1 
      }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ 
        duration: 15, 
        ease: "linear",
        scale: { duration: 0.5 }
      }}
      onAnimationComplete={() => onReachEnd(item.spawnId)}
      style={{
        // A hacky way to pause: framer motion doesn't have a simple pause prop for declarative, 
        // but since we unmount on modal, we don't strictly need pause if the game pauses by stopping logic.
        // For a full TD we'd use useAnimation(), but this is okay for a prototype.
      }}
    >
      <div style={{ pointerEvents: 'none' }}>{item.icon}</div>
    </motion.div>
  );
};

function App() {
  const [guardianXP, setGuardianXP] = useState(0);
  const [hp, setHp] = useState(5);
  const [trashList, setTrashList] = useState<ActiveTrash[]>([]);
  const [modalInfo, setModalInfo] = useState<{ tip: string; title: string; show: boolean }>({ tip: '', title: '', show: false });
  const [activeBin, setActiveBin] = useState<Category | null>(null);
  
  interface FloatingText { id: string; x: number; y: number; text: string; color: string; }
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);
  const [isShaking, setIsShaking] = useState(false);
  const [prevLevel, setPrevLevel] = useState(1);
  
  const isPausedRef = useRef(false);
  isPausedRef.current = modalInfo.show;

  // Spawning logic
  useEffect(() => {
    const spawnInterval = setInterval(() => {
      if (isPausedRef.current || hp <= 0) return;
      
      const newTrash = getRandomTrashArray(1)[0];
      setTrashList(prev => [...prev, { ...newTrash, spawnId: Math.random().toString() }]);
    }, 3000); // Spawn every 3 seconds

    return () => clearInterval(spawnInterval);
  }, [hp]);

  const guardianData = GUARDIAN_LEVELS.slice().reverse().find(lvl => guardianXP >= lvl.minXp) || GUARDIAN_LEVELS[0];
  const maxHp = 5;

  useEffect(() => {
    if (guardianData.level > prevLevel) {
      setPrevLevel(guardianData.level);
      playSound('chomp'); // Or fanfare overlay
      addFloatingText(window.innerWidth / 2, window.innerHeight / 2, 'LEVEL UP!', '#ffcc00');
    }
  }, [guardianData.level, prevLevel]);

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 400);
  };

  const addFloatingText = (x: number, y: number, text: string, color: string) => {
    const id = Math.random().toString();
    setFloatingTexts(prev => [...prev, { id, x, y, text, color }]);
    setTimeout(() => setFloatingTexts(prev => prev.filter(t => t.id !== id)), 1000);
  };

  const handleDrag = (info: PanInfo) => {
    const elements = document.elementsFromPoint(info.point.x, info.point.y);
    const dropzone = elements.find(el => el.getAttribute('data-bin'));
    if (dropzone) {
      setActiveBin(dropzone.getAttribute('data-bin') as Category);
    } else {
      setActiveBin(null);
    }
  };

  const handleDrop = (item: ActiveTrash, info: PanInfo) => {
    setActiveBin(null);
    
    const elements = document.elementsFromPoint(info.point.x, info.point.y);
    const dropzone = elements.find(el => el.getAttribute('data-bin'));

    if (dropzone) {
      const targetCat = dropzone.getAttribute('data-bin') as Category;

      // Always remove the handled item from the walking list
      setTrashList(prev => prev.filter(t => t.spawnId !== item.spawnId));

      if (targetCat === item.category) {
        // Correct Category: Gain XP
        playSound('chomp');
        setGuardianXP(prev => prev + 10);
        addFloatingText(info.point.x, info.point.y - 50, '+10 XP', '#4caf50');
      } else {
        // Wrong Category: Show Modal and Lose HP
        playSound('error');
        setHp(prev => Math.max(0, prev - 1));
        triggerShake();
        const binName = BINS.find(b => b.id === item.category)?.name;
        setModalInfo({
          show: true,
          title: `Defense Error! This is ${binName}!`,
          tip: item.tip
        });
      }
    }
    // Missed throw
    else {
      playSound('error');
      setTrashList(prev => prev.filter(t => t.spawnId !== item.spawnId));
      setHp(prev => Math.max(0, prev - 1));
      triggerShake();
    }
  };

  const handleReachEnd = (spawnId: string) => {
    // Reached the carrot!
    setTrashList(prev => {
      if (prev.some(t => t.spawnId === spawnId)) {
        playSound('error');
        setHp(currHp => Math.max(0, currHp - 1));
        triggerShake();
        return prev.filter(t => t.spawnId !== spawnId);
      }
      return prev;
    });
  };

  const closeModal = () => setModalInfo(prev => ({ ...prev, show: false }));

  const resetGame = () => {
    setHp(5);
    setGuardianXP(0);
    setTrashList([]);
    closeModal();
  };

  return (
    <div className={`td-container ${isShaking ? 'screen-shake' : ''}`}>
      {/* Floating Texts */}
      <AnimatePresence>
        {floatingTexts.map(ft => (
          <motion.div
            key={ft.id}
            initial={{ opacity: 1, y: ft.y, x: ft.x, scale: 0.5 }}
            animate={{ opacity: 0, y: ft.y - 100, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="floating-text"
            style={{ color: ft.color, left: ft.x, top: ft.y }}
          >
            {ft.text}
          </motion.div>
        ))}
      </AnimatePresence>
      {/* HUD Header */}
      <div className="td-header">
        <h1 className="title text-stroke">Eco Defense</h1>
        <div className="score-board">
          ✨ XP: {guardianXP}
        </div>
      </div>

      {/* SVG Path Background */}
      <svg className="td-map-svg" preserveAspectRatio="none" viewBox="0 0 100 100">
        <polyline points="10,10 80,10 80,50 20,50 20,90 80,90" className="td-path-line" vectorEffect="non-scaling-stroke" />
        <polyline points="10,10 80,10 80,50 20,50 20,90 80,90" className="td-path-inner" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* Base / Carrot (Guardian) */}
      <div className="guardian-base" style={{ left: '80%', top: '90%' }}>
        
        <div className="guardian-pedestal"></div>
        
        <div className="guardian-avatar-group">
          {/* HP Bar floats above the character's head */}
          <div className="hp-bar-container">
            <div className="hp-bar-fill" style={{ width: `${(hp / maxHp) * 100}%` }} />
          </div>

          <motion.img 
            key={guardianData.level}
            src={guardianData.imageUrl} 
            alt={guardianData.title}
            className="guardian-avatar-img"
            initial={{ scale: 0, rotate: -360, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          />
        </div>
        
        <div className="level-badge">Lv.{guardianData.level}</div>
      </div>

      {/* Towers (Bins) */}
      {BINS.map((bin, index) => {
        const isActive = activeBin === bin.id;
        const coords = TOWER_COORDS[index];
        return (
          <div 
            key={bin.id} 
            className={`tower-slot glass-panel ${isActive ? 'active' : ''}`}
            style={{ left: coords.left, top: coords.top, backgroundColor: bin.color }}
            data-bin={bin.id}
          >
            <div className="bin-icon" style={{ pointerEvents: 'none' }}>{bin.icon}</div>
            <div className="bin-label" style={{ pointerEvents: 'none' }}>{bin.name}</div>
          </div>
        );
      })}

      {/* Enemies (Trash) */}
      <AnimatePresence>
        {trashList.map(trash => (
          <WalkingTrash 
            key={trash.spawnId} 
            item={trash} 
            onDrag={handleDrag} 
            onDrop={handleDrop} 
            onReachEnd={handleReachEnd}
          />
        ))}
      </AnimatePresence>

      {/* Game Over Modal */}
      {hp <= 0 && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="modal-title">Base Polluted!</h2>
            <p className="modal-tip">The guardian has fallen, please regroup and try again!</p>
            <button className="modal-btn" onClick={resetGame}>Restart</button>
          </div>
        </div>
      )}

      {/* Educational Modal */}
      {modalInfo.show && hp > 0 && (
        <div className="modal-overlay" onClick={closeModal}>
          <motion.div 
            className="modal-content"
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            onClick={e => e.stopPropagation()}
            transition={{ type: 'spring', bounce: 0.6 }}
          >
            <h2 className="modal-title">{modalInfo.title}</h2>
            <p className="modal-tip">{modalInfo.tip}</p>
            <button className="modal-btn" onClick={closeModal}>Continue Defense</button>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default App;
