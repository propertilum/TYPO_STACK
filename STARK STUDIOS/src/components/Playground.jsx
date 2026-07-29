import React, { useState, useRef } from 'react';

const Playground = () => {
  const [stickers, setStickers] = useState([
    {
      id: 1,
      type: 'window',
      title: 'TERMINAL.EXE',
      x: 30,
      y: 40,
      w: 240,
      h: 140,
      color: '#000000',
      textColor: '#00FF66',
      rotate: -2,
      content: () => (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', padding: '8px', pointerEvents: 'none' }}>
          <div>&gt; SYSTEM STATE: ACTIVE</div>
          <div>&gt; PLOTTER ENGINE: STABLE</div>
          <div style={{ color: '#fff' }}>&gt; DRAG [↻] TO ROTATE ELEMENT</div>
        </div>
      )
    },
    {
      id: 2,
      type: 'badge',
      text: '⚠️ BOLD DESIGN AHEAD',
      x: 280,
      y: 50,
      w: 230,
      h: 45,
      color: 'var(--theme-accent)',
      textColor: '#000000',
      rotate: 4,
      content: null
    },
    {
      id: 3,
      type: 'glyph',
      text: '✦',
      x: 80,
      y: 200,
      w: 90,
      h: 90,
      color: 'var(--theme-primary)',
      textColor: '#000000',
      rotate: -8,
      content: () => (
        <div style={{ fontSize: '3.5rem', fontWeight: '900', textAlign: 'center', lineHeight: '80px', userSelect: 'none', pointerEvents: 'none' }}>✦</div>
      )
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [activeId, setActiveId] = useState(null);
  const [isRotating, setIsRotating] = useState(false);
  
  const dragStart = useRef({ x: 0, y: 0 });
  const initialRotation = useRef(0);
  const stickerCenter = useRef({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  // Extract coordinates from mouse or touch event
  const getEventCoordinates = (e) => {
    if (e.touches && e.touches.length > 0) {
      return { clientX: e.touches[0].clientX, clientY: e.touches[0].clientY };
    }
    return { clientX: e.clientX, clientY: e.clientY };
  };

  // --- DYNAMIC CREATION PIPELINE ---
  const handleCreateSticker = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const rawInput = inputText;
    const isAllCaps = rawInput === rawInput.toUpperCase() && rawInput.length > 2;
    const upperInput = rawInput.toUpperCase();
    
    let stickerColor = 'var(--theme-primary)';
    let stickerTextColor = '#000000';
    let randomRotation = Math.floor(Math.random() * 12) - 6; 
    let stickerHeight = 45;
    let type = 'pill';

    if (isAllCaps || /ANGER|LOUD|CRASH|ALERT|!/i.test(upperInput)) {
        stickerColor = '#FF3333'; 
        stickerTextColor = '#ffffff';
        randomRotation = Math.floor(Math.random() * 20) - 10;
        stickerHeight = 50;
        type = 'badge';
    } else if (/SYNC|LOG|CALM|SYS|DATA|CODE/i.test(upperInput)) {
        stickerColor = '#000000';
        stickerTextColor = '#00FF66';
        randomRotation = Math.floor(Math.random() * 4) - 2;
        type = 'pill';
    }

    const newSticker = {
      id: Date.now(),
      type: type,
      text: `✦ ${rawInput.toUpperCase()} ✦`,
      x: 40 + Math.random() * 100,
      y: 60 + Math.random() * 80,
      w: Math.max(180, rawInput.length * 11 + 75), // Width buffer for integrated rotation handle
      h: stickerHeight,
      color: stickerColor,
      textColor: stickerTextColor,
      rotate: randomRotation,
      content: null
    };

    setStickers((prev) => [...prev, newSticker]);
    setInputText('');
  };

  // --- INTERACTIVE DRAG & ROTATE ENGINE ---
  const handleStartInteraction = (e, id, currentX, currentY, startRotationMode = false) => {
    // Prevent default scroll behaviors on touch events
    if (e.cancelable) {
      e.preventDefault();
    }
    e.stopPropagation();
    
    const coords = getEventCoordinates(e);
    setActiveId(id);
    
    const target = stickers.find(s => s.id === id);

    if (startRotationMode) {
      setIsRotating(true);
      initialRotation.current = target.rotate;
      
      const canvasBounds = canvasRef.current.getBoundingClientRect();
      stickerCenter.current = {
        x: canvasBounds.left + target.x + (target.w / 2),
        y: canvasBounds.top + target.y + (target.h / 2)
      };
      
      const initialAngle = Math.atan2(coords.clientY - stickerCenter.current.y, coords.clientX - stickerCenter.current.x);
      dragStart.current = { angle: initialAngle };
    } else {
      setIsRotating(false);
      dragStart.current = {
        x: coords.clientX - currentX,
        y: coords.clientY - currentY
      };
    }
  };

  const handleDragOrRotateMove = (e) => {
    if (activeId === null) return;
    
    // Prevent touch scrolling while interacting inside the canvas
    if (e.cancelable) {
      e.preventDefault();
    }

    const coords = getEventCoordinates(e);

    if (isRotating) {
      const currentAngle = Math.atan2(coords.clientY - stickerCenter.current.y, coords.clientX - stickerCenter.current.x);
      const angleDiff = currentAngle - dragStart.current.angle;
      const degrees = angleDiff * (180 / Math.PI);

      setStickers(prev =>
        prev.map(s => s.id === activeId ? { ...s, rotate: initialRotation.current + degrees } : s)
      );
    } else {
      const canvasBounds = canvasRef.current.getBoundingClientRect();
      const targetSticker = stickers.find(s => s.id === activeId);
      
      let newX = coords.clientX - dragStart.current.x;
      let newY = coords.clientY - dragStart.current.y;

      // Keep stickers contained inside canvas boundaries
      if (newX < 0) newX = 0;
      if (newY < 0) newY = 0;
      if (newX > canvasBounds.width - targetSticker.w) newX = canvasBounds.width - targetSticker.w;
      if (newY > canvasBounds.height - targetSticker.h) newY = canvasBounds.height - targetSticker.h;

      setStickers(prev =>
        prev.map(s => s.id === activeId ? { ...s, x: newX, y: newY } : s)
      );
    }
  };

  const handleEndInteraction = () => {
    setActiveId(null);
    setIsRotating(false);
  };

  return (
    <section id="sticker-sandbox" style={styles.playgroundSection}>
      <div style={styles.headerBlock}>
        <h2 style={styles.sectionTitle}>PLAYGROUND // Sticker Sandbox</h2>
        <p style={styles.sectionSubtitle}>Type a custom message below to create a sticker. Drag them around and use the [↻] handle to spin them!</p>
      </div>

      <form onSubmit={handleCreateSticker} style={styles.generatorBar}>
        <input
          type="text"
          maxLength="25"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type a sticker message [e.g. BOUNCY, CALM]..."
          style={styles.generatorInput}
        />
        <button type="submit" className="brutal-btn" style={styles.generateBtn}>
          Add Sticker ↗
        </button>
      </form>

      <div
        ref={canvasRef}
        onMouseMove={handleDragOrRotateMove}
        onTouchMove={handleDragOrRotateMove}
        onMouseUp={handleEndInteraction}
        onTouchEnd={handleEndInteraction}
        onMouseLeave={handleEndInteraction}
        style={styles.canvasFrame}
      >
        {stickers.map((sticker) => (
          <div
            key={sticker.id}
            onMouseDown={(e) => handleStartInteraction(e, sticker.id, sticker.x, sticker.y, false)}
            onTouchStart={(e) => handleStartInteraction(e, sticker.id, sticker.x, sticker.y, false)}
            style={{
              ...styles.stickerNode,
              left: `${sticker.x}px`,
              top: `${sticker.y}px`,
              width: `${sticker.w}px`,
              height: `${sticker.h}px`,
              backgroundColor: sticker.type === 'window' ? 'var(--theme-card-bg)' : sticker.color,
              color: sticker.textColor,
              transform: `rotate(${sticker.rotate}deg)`,
              cursor: activeId === sticker.id && !isRotating ? 'grabbing' : 'grab',
              zIndex: activeId === sticker.id ? 999 : 10,
              boxShadow: activeId === sticker.id ? 'var(--shadow-primary)' : '4px 4px 0px #000000',
            }}
          >
            {sticker.type === 'window' ? (
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ ...styles.windowHeader, backgroundColor: 'var(--theme-text)', color: 'var(--theme-bg)' }}>
                  <span style={styles.windowTitle}>{sticker.title}</span>
                  <div style={styles.windowControls}>
                    {/* Rotation Handle */}
                    <span 
                      onMouseDown={(e) => handleStartInteraction(e, sticker.id, sticker.x, sticker.y, true)}
                      onTouchStart={(e) => handleStartInteraction(e, sticker.id, sticker.x, sticker.y, true)}
                      style={styles.rotateControlAnchorWindow}
                    >
                      ↻
                    </span>
                    <span style={styles.winDot}></span>
                  </div>
                </div>
                <div style={{ flexGrow: 1, backgroundColor: sticker.color, color: sticker.textColor, overflow: 'hidden' }}>
                  {sticker.content()}
                </div>
              </div>
            ) : (
              <div style={styles.badgeLayoutFrame}>
                <div style={styles.plainTextContainer}>
                  {sticker.content ? sticker.content() : sticker.text}
                </div>
                {/* Rotation Handle */}
                <div 
                  onMouseDown={(e) => handleStartInteraction(e, sticker.id, sticker.x, sticker.y, true)}
                  onTouchStart={(e) => handleStartInteraction(e, sticker.id, sticker.x, sticker.y, true)}
                  style={styles.rotateControlAnchorPill}
                >
                  ↻
                </div>
              </div>
            )}
          </div>
        ))}

        <div style={styles.canvasWatermark}>[ INTERACTIVE SANDBOX BOARD ]</div>
      </div>
    </section>
  );
};

const styles = {
  playgroundSection: { padding: '32px 0 64px 0', width: '100%', boxSizing: 'border-box' },
  headerBlock: { borderLeft: 'var(--border-thick)', paddingLeft: '16px', marginBottom: '24px' },
  sectionTitle: { fontSize: 'var(--text-h1)', color: 'var(--theme-text)' },
  sectionSubtitle: { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-small)', color: 'var(--theme-text)', marginTop: '4px' },
  
  generatorBar: { display: 'flex', gap: '12px', width: '100%', marginBottom: '24px', flexWrap: 'wrap' },
  generatorInput: { flex: '1 1 300px', border: 'var(--border-thick)', padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', backgroundColor: 'var(--theme-card-bg)', color: 'var(--theme-text)', outline: 'none' },
  generateBtn: { backgroundColor: 'var(--theme-secondary)', color: '#000000', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 'bold' },

  canvasFrame: { position: 'relative', width: '100%', height: '440px', backgroundColor: 'var(--theme-card-bg)', border: 'var(--border-thick)', boxShadow: 'var(--shadow-primary)', overflow: 'hidden', userSelect: 'none', backgroundImage: 'radial-gradient(var(--theme-text) 1.5px, transparent 1.5px)', backgroundSize: '24px 24px', touchAction: 'none' },
  stickerNode: { position: 'absolute', border: 'var(--border-thick)', boxSizing: 'border-box', overflow: 'hidden', display: 'flex', flexDirection: 'column', touchAction: 'none' },
  
  windowHeader: { height: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px', borderBottom: 'var(--border-thick)' },
  windowTitle: { fontFamily: 'var(--font-mono)', fontSize: '0.65rem', fontWeight: 'bold' },
  windowControls: { display: 'flex', gap: '8px', alignItems: 'center' },
  winDot: { width: '6px', height: '6px', backgroundColor: 'currentColor', borderRadius: '50%' },
  
  rotateControlAnchorWindow: { fontFamily: 'var(--font-mono)', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 'bold', padding: '0 2px', display: 'inline-block', userSelect: 'none', touchAction: 'none' },
  badgeLayoutFrame: { display: 'flex', height: '100%', width: '100%', alignItems: 'center', justifyContent: 'space-between' },
  plainTextContainer: { flexGrow: 1, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: '900', fontSize: '0.8rem', padding: '0 8px', textAlign: 'center', whiteSpace: 'nowrap' },
  rotateControlAnchorPill: { height: '100%', width: '32px', borderLeft: 'var(--border-thin)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', cursor: 'pointer', backgroundColor: 'rgba(0,0,0,0.05)', color: 'inherit', fontWeight: 'bold', userSelect: 'none', touchAction: 'none' },
  
  canvasWatermark: { position: 'absolute', bottom: '12px', left: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--theme-text)', opacity: 0.25, fontWeight: 'bold' }
};

export default Playground;