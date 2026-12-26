import React, { useRef, useState, useEffect } from 'react';
import { Eraser, Eye, EyeOff, Undo2 } from 'lucide-react';

export default function DrawingCanvas({ guideChar = 'あ', size = 250 }) {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const [inkColor, setInkColor] = useState('#3a302d');
  const [strokes, setStrokes] = useState([]);
  const currentStrokeRef = useRef([]);

  const redraw = (allStrokes) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 7;
    allStrokes.forEach((s) => {
      if (s.points.length < 2) return;
      ctx.strokeStyle = s.color;
      ctx.beginPath();
      ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length; i += 1) {
        ctx.lineTo(s.points[i].x, s.points[i].y);
      }
      ctx.stroke();
    });
  };

  useEffect(() => {
    setStrokes([]);
    redraw([]);
  }, [guideChar]);

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (e) => {
    e.preventDefault();
    const p = getPoint(e);
    setIsDrawing(true);
    currentStrokeRef.current = [p];
  };

  const moveDraw = (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const p = getPoint(e);
    currentStrokeRef.current.push(p);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const pts = currentStrokeRef.current;
    if (pts.length >= 2) {
      ctx.strokeStyle = inkColor;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[pts.length - 2].x, pts[pts.length - 2].y);
      ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
      ctx.stroke();
    }
  };

  const endDraw = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (currentStrokeRef.current.length > 0) {
      const next = [...strokes, { color: inkColor, points: [...currentStrokeRef.current] }];
      setStrokes(next);
    }
    currentStrokeRef.current = [];
  };

  const handleUndo = () => {
    const next = strokes.slice(0, -1);
    setStrokes(next);
    redraw(next);
  };

  const handleClear = () => {
    setStrokes([]);
    redraw([]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <div className="canvas-wrap" style={{ width: size, height: size }}>
        <div className="canvas-grid" />
        {showGuide && <div className="canvas-guide" style={{ fontSize: Math.round(size * 0.65) }}>{guideChar}</div>}
        <canvas
          ref={canvasRef}
          width={size}
          height={size}
          className="canvas-el"
          onMouseDown={startDraw}
          onMouseMove={moveDraw}
          onMouseUp={endDraw}
          onMouseLeave={endDraw}
          onTouchStart={startDraw}
          onTouchMove={moveDraw}
          onTouchEnd={endDraw}
        />
      </div>
      <div className="btn-group" style={{ justifyContent: 'center' }}>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowGuide((g) => !g)}>
          {showGuide ? <EyeOff size={14} /> : <Eye size={14} />}
          <span>{showGuide ? 'Hide Guide' : 'Show Guide'}</span>
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleUndo} disabled={strokes.length === 0}>
          <Undo2 size={14} /> Undo
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleClear}>
          <Eraser size={14} /> Clear
        </button>
        {['#3a302d', '#d65b6c', '#346f9e', '#3d754c'].map((c) => (
          <button
            key={c}
            type="button"
            aria-label={`Select ink color ${c}`}
            onClick={() => setInkColor(c)}
            style={{
              width: 24, height: 24, borderRadius: '50%', background: c,
              border: inkColor === c ? '3px solid var(--sakura)' : '2px solid var(--border)',
            }}
          />
        ))}
      </div>
      <span className="text-xs text-muted">Strokes drawn: {strokes.length} · Trace with finger or mouse</span>
    </div>
  );
}
