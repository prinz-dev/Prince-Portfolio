import { useEffect, useRef, type PointerEvent } from 'react';

interface StudioPortraitProps {
  name: string;
  baseUrl: string;
  revealUrl: string;
  showAlternate: boolean;
  onToggle: () => void;
}

type Stamp = { x: number; y: number; born: number };
const TRAIL_MS = 950;
const ANGLE = .22;

// Draw a continuous curved stroke with an angled, elliptical brush.
function paintTrail(ctx: CanvasRenderingContext2D, points: Stamp[], now: number, ratio: number, rx: number, ry: number) {
  const cos = Math.cos(ANGLE), sin = Math.sin(ANGLE);
  const local = points.map(({ x, y, born }) => ({
    x: (x * cos + y * sin) / rx, y: (-x * sin + y * cos) / ry, born,
  }));
  ctx.setTransform(ratio * cos * rx, ratio * sin * rx, -ratio * sin * ry, ratio * cos * ry, 0, 0);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = ctx.fillStyle = '#fff';
  for (let i = 0; i < local.length; i++) {
    const point = local[i];
    const age = Math.max(0, now - point.born);
    const t = Math.min(1, Math.max(0, (age - 110) / (TRAIL_MS - 110)));
    const size = Math.pow(1 - t * t * (3 - 2 * t), .65);
    if (size < .01) continue;
    if (local.length === 1) {
      ctx.beginPath();
      ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    const previous = local[i - 1], next = local[i + 1];
    const start = previous ? { x: (previous.x + point.x) / 2, y: (previous.y + point.y) / 2 } : point;
    const end = next ? { x: (point.x + next.x) / 2, y: (point.y + next.y) / 2 } : point;
    ctx.beginPath();
    ctx.lineWidth = 2 * size;
    ctx.moveTo(start.x, start.y);
    ctx.quadraticCurveTo(point.x, point.y, end.x, end.y);
    ctx.stroke();
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

export default function StudioPortrait({ name, baseUrl, revealUrl, showAlternate, onToggle }: StudioPortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const baseRef = useRef<HTMLImageElement>(null);
  const alternate = useRef<HTMLImageElement | null>(null);
  const frame = useRef(0);
  const trail = useRef<Stamp[]>([]);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const masks = useRef<{ inside: HTMLCanvasElement; rim: HTMLCanvasElement; image: HTMLCanvasElement } | null>(null);

  useEffect(() => {
    const photo = new Image();
    photo.onload = () => { alternate.current = photo; };
    photo.src = revealUrl;
    return () => { photo.onload = null; alternate.current = null; };
  }, [revealUrl]);

  useEffect(() => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    trail.current = [];
    lastPoint.current = null;
    canvasRef.current?.parentElement?.classList.remove('is-scanning');
    return () => cancelAnimationFrame(frame.current);
  }, [showAlternate, revealUrl]);

  const draw = () => {
    const canvas = canvasRef.current;
    const original = baseRef.current;
    const metal = alternate.current;
    if (!canvas || !original?.complete || !original.naturalWidth || !metal) { frame.current = 0; return; }
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) { frame.current = 0; return; }
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(width * ratio), h = Math.round(height * ratio);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const ctx = canvas.getContext('2d');
    if (!ctx) { frame.current = 0; return; }
    if (!masks.current) masks.current = {
      inside: document.createElement('canvas'), rim: document.createElement('canvas'), image: document.createElement('canvas'),
    };
    const { inside, rim, image } = masks.current;
    for (const layer of [inside, rim, image]) {
      if (layer.width !== w || layer.height !== h) { layer.width = w; layer.height = h; }
      const layerCtx = layer.getContext('2d');
      layerCtx?.setTransform(1, 0, 0, 1, 0, 0);
      layerCtx?.clearRect(0, 0, w, h);
    }
    const mask = inside.getContext('2d'), edge = rim.getContext('2d'), reveal = image.getContext('2d');
    if (!mask || !edge || !reveal) { frame.current = 0; return; }
    const now = performance.now();
    trail.current = trail.current.filter((point) => now - point.born < TRAIL_MS);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (!trail.current.length) {
      canvas.parentElement?.classList.remove('is-scanning');
      frame.current = 0;
      return;
    }
    canvas.parentElement?.classList.add('is-scanning');
    const radius = Math.min(22, Math.max(12, width * .045));
    paintTrail(mask, trail.current, now, ratio, radius, radius * .18);
    paintTrail(edge, trail.current, now, ratio, radius + .55, radius * .18 + .55);
    // Feather the mask slightly so the small reveal blends into the portrait.
    reveal.filter = `blur(${.55 * ratio}px)`;
    reveal.drawImage(inside, 0, 0);
    reveal.filter = 'none';
    mask.clearRect(0, 0, w, h);
    mask.drawImage(image, 0, 0);
    reveal.clearRect(0, 0, w, h);
    ctx.drawImage(showAlternate ? metal : original, 0, 0, w, h);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.drawImage(inside, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    reveal.drawImage(showAlternate ? original : metal, 0, 0, w, h);
    reveal.globalCompositeOperation = 'destination-in';
    reveal.drawImage(inside, 0, 0);
    reveal.globalCompositeOperation = 'source-over';
    ctx.drawImage(image, 0, 0);
    edge.globalCompositeOperation = 'destination-out';
    edge.drawImage(inside, 0, 0);
    edge.globalCompositeOperation = 'source-in';
    const gold = edge.createLinearGradient(0, 0, w, h);
    gold.addColorStop(0, '#c99649');
    gold.addColorStop(.5, '#ffe8a3');
    gold.addColorStop(1, '#d9a853');
    edge.fillStyle = gold;
    edge.fillRect(0, 0, w, h);
    edge.globalCompositeOperation = 'source-over';
    ctx.shadowColor = '#e9bc61';
    ctx.globalAlpha = .7;
    ctx.shadowBlur = .8 * ratio;
    ctx.drawImage(rim, 0, 0);
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    frame.current = requestAnimationFrame(draw);
  };

  const move = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const previous = lastPoint.current ?? point;
    const steps = Math.max(1, Math.ceil(Math.hypot(point.x - previous.x, point.y - previous.y) / 6));
    const born = performance.now();
    const previousBorn = trail.current[trail.current.length - 1]?.born ?? born;
    for (let i = 1; i <= steps; i++) trail.current.push({
      x: previous.x + (point.x - previous.x) * i / steps,
      y: previous.y + (point.y - previous.y) * i / steps,
      born: born - (1 - i / steps) * Math.min(32, born - previousBorn),
    });
    if (trail.current.length > 320) trail.current.splice(0, trail.current.length - 320);
    lastPoint.current = point;
    if (!frame.current) frame.current = requestAnimationFrame(draw);
  };

  const stop = () => { lastPoint.current = null; };

  return (
    <button type="button" className={`studio-portrait${showAlternate ? ' is-alternate' : ''}`}
      aria-label={`Switch ${name}'s portrait`} aria-pressed={showAlternate}
      onPointerEnter={move} onPointerMove={move} onPointerLeave={stop} onPointerCancel={stop}
      onClick={() => { stop(); onToggle(); }}>
      <img ref={baseRef} src={baseUrl} alt={`${name} seated in the studio`} draggable={false} className="studio-portrait-base" />
      <svg className="studio-forehead-shadow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="studio-forehead-shadow-soft" d="M48 11.33 C51.1 11.55 53.6 11.86 55.7 11.86 C57.7 11.86 59 11.44 60.1 11.12" />
        <path className="studio-forehead-shadow-edge" d="M48 11.33 C51.1 11.55 53.6 11.86 55.7 11.86 C57.7 11.86 59 11.44 60.1 11.12" />
      </svg>
      <img src={revealUrl} alt="" draggable={false} className="studio-portrait-preview" />
      <canvas ref={canvasRef} aria-hidden="true" className="studio-portrait-canvas" />
    </button>
  );
}
