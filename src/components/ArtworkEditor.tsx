import type { Anchor } from './surfacePrint';
import { useEffect, useRef, useState } from 'react';
import { UploadCloud, Trash2, RotateCcw, Move } from 'lucide-react';

export const zones = ['front','back','leftSleeve','rightSleeve','leftShoulder','rightShoulder'] as const;
export type PrintSide = typeof zones[number];
export const labels = ['Front','Back','Left sleeve','Right sleeve','Left shoulder','Right shoulder'];
export type Design = {
  anchor?: Anchor;
  image: { source: HTMLImageElement; data: string; name: string; vector: boolean; bounds: Crop | null } | null;
  trim: boolean;
  mode: 'image' | 'text';
  text: string;
  color: string;
  font: string;
  size: number;
  x: number;
  y: number;
  angle: number;
  opacity: number;
};
export const chest = { size: 28, x: 78, y: 16, angle: 0, opacity: 100 };
export const initialDesign: Design = {
  ...chest, trim: true, mode: 'image', image: null, text: '', font: 'Arial', color: '#10233f',
};
const armDefault = { ...initialDesign, size: 65, x: 50, y: 50 };
export const defaults = {
  leftSleeve: armDefault, rightSleeve: armDefault, leftShoulder: armDefault, rightShoulder: armDefault,
  front: initialDesign, back: { ...initialDesign, size: 68, x: 50, y: 35 },
};
export type Prints = Record<PrintSide, Design[]>;
export const blankPrints = Object.fromEntries(zones.map(z => [z,[defaults[z]]])) as Prints;
export const hasArt = (d: Design) => d.mode === 'image' ? !!d.image : !!d.text.trim();

type Crop = [number, number, number, number];

// Measure alpha on a small copy. Keep the original pixels for the final draw.
export function visibleBounds(image: HTMLImageElement): Crop | null {
  const canvas = document.createElement('canvas');
  const ratio = Math.min(1, 768 / Math.max(image.naturalWidth, image.naturalHeight));
  const w = canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
  const h = canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(image, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h).data;
  let left = w, top = h, right = 0, bottom = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (pixels[(y * w + x) * 4 + 3] === 0) continue;
      left = Math.min(left, x);
      right = Math.max(right, x + 1);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y + 1);
    }
  }
  if (!right) throw new Error('empty');
  if (left === 0 && top === 0 && right === w && bottom === h) return null;
  const sx = image.naturalWidth / w, sy = image.naturalHeight / h;
  return [left * sx, top * sy, (right - left) * sx, (bottom - top) * sy];
}

const width = 1024, height = 1280;
export function drawPrint(canvas: HTMLCanvasElement, designs: Design[]) {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  for (const d of designs) {
    if (!hasArt(d)) continue;
    ctx.save();
    paint(ctx, d);
    ctx.restore();
  }
}

function paint(ctx: CanvasRenderingContext2D, d: Design) {
  ctx.font = 'bold 160px ' + d.font;
  const img = d.mode === 'image' ? d.image?.source : null;
  const crop = img && d.trim ? d.image?.bounds : null;
  const w = crop?.[2] ?? img?.naturalWidth ?? ctx.measureText(d.text).width;
  const h = crop?.[3] ?? img?.naturalHeight ?? 190;
  const angle = d.angle * Math.PI / 180;
  const c = Math.abs(Math.cos(angle)), s = Math.abs(Math.sin(angle));
  const scale = width * .01 * d.size / Math.max(w * c + h * s, h * c + w * s, 1);
  const dx = (w * c + h * s) * scale / 2 + 4;
  const dy = (h * c + w * s) * scale / 2 + 4;
  // Keep a clear border so texture clamping never smears the outside pixels.
  ctx.translate(Math.max(dx, Math.min(width - dx, width * d.x / 100)),
    Math.max(dy, Math.min(height - dy, height * d.y / 100)));
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.globalAlpha = d.opacity / 100;
  ctx.imageSmoothingQuality = 'high';
  if (img && crop) ctx.drawImage(img, ...crop, -w / 2, -h / 2, w, h);
  else if (img) ctx.drawImage(img, -w / 2, -h / 2, w, h);
  else {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = d.color;
    ctx.fillText(d.text, 0, 0);
  }
}

// Flood only connected border pixels so enclosed details survive.
async function cutBackground(image: NonNullable<Design['image']>) {
  const canvas = document.createElement('canvas');
  const scale = Math.min(image.vector ? 4 : 1, 2048 / Math.max(image.source.naturalWidth, image.source.naturalHeight));
  const w = canvas.width = Math.max(1, Math.round(image.source.naturalWidth * scale));
  const h = canvas.height = Math.max(1, Math.round(image.source.naturalHeight * scale));
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(image.source, 0, 0, w, h);
  const frame = ctx.getImageData(0, 0, w, h);
  const p = frame.data;
  const corners = [0, w-1, w*(h-1), w*h-1].map(i => p.slice(i*4,i*4+4)).filter(c => c[3] > 200);
  const distance = (a: Uint8ClampedArray, i: number, b: Uint8ClampedArray) =>
    (a[i]-b[0])**2 + (a[i+1]-b[1])**2 + (a[i+2]-b[2])**2;
  const bg = corners.find(c => corners.filter(b => distance(c,0,b) < 1600).length >= 2);
  if (!bg) throw Error();
  const queue = new Uint32Array(w*h);
  let end = 0;
  const visit = (i: number) => {
    if (!p[i*4+3] || distance(p,i*4,bg) > 2400) return;
    p[i*4+3] = 0;
    queue[end++] = i;
  };
  for (let x=0; x<w; x++) { visit(x); visit(w*(h-1)+x); }
  for (let y=0; y<h; y++) { visit(w*y); visit(w*y+w-1); }
  for (let j=0; j<end; j++) {
    const i = queue[j];
    if (i%w) visit(i-1);
    if (i%w < w-1) visit(i+1);
    if (i>=w) visit(i-w);
    if (i<w*(h-1)) visit(i+w);
  }
  if (!end) throw Error();
  ctx.putImageData(frame,0,0);
  const source = new Image();
  source.src = canvas.toDataURL();
  await source.decode();
  return { source, data: source.src, vector: false, name: image.name + '.png', bounds: visibleBounds(source) };
}

interface Props {
  design: Design;
  side: PrintSide;
  stack: Design[];
  update: (patch: Partial<Design>) => void;
  body: string;
}
const chip = 'cursor-pointer rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold transition hover:border-orange-400 aria-pressed:border-[#0B1F3A] aria-pressed:bg-[#0B1F3A] aria-pressed:text-white';

export function ArtworkEditor({ design: d, side, stack, update, body }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const preview = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState('');
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const request = useRef(0);
  useEffect(() => () => { request.current++; }, []);
  useEffect(() => {
    if (preview.current) drawPrint(preview.current, stack.filter(item=>!item.anchor));
  }, [stack]);

  async function upload(file?: File) {
    if (!file) return;
    const id = ++request.current;
    setBusy(false);
    setError('');
    if (!['image/png','image/jpeg','image/webp','image/svg+xml'].includes(file.type)) {
      setError('Choose a PNG, JPG, WebP or SVG image.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('This image exceeds 10 MB. Try a smaller file.');
      return;
    }
    setBusy(true);

    try {
      const source = new Image();
      const data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      source.src = data;
      await source.decode();
      if (id !== request.current) return;
      if (!source.naturalWidth || !source.naturalHeight) throw Error();
      update({ trim: true, image: { name: file.name, source, data, bounds: visibleBounds(source), vector: file.type === 'image/svg+xml' }, mode: 'image' });
    } catch (err) {
      if (id === request.current) setError(err instanceof Error && err.message === 'empty'
        ? 'This image is fully transparent. Choose one with visible artwork.'
        : 'Could not read this image. Try exporting it again as a PNG.');
    } finally {

      if (id === request.current) setBusy(false);
    }
  }

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const percent = (n: number) => Math.max(0, Math.min(100, Math.round(n * 100)));
    update({ x: percent((e.clientX - box.left) / box.width), y: percent((e.clientY - box.top) / box.height) });
  };
  return (
    <section className="space-y-4 text-[#0B1F3A]">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-serif text-2xl">Logo &amp; <i className="text-[#F26522]">Art</i></h2>
        <span className="text-xs text-slate-500">Drag artwork on the shirt</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {(['image','text'] as const).map(mode => <button key={mode} className={chip}
          aria-pressed={d.mode === mode} onClick={() => { request.current++; setBusy(false); setError(''); update({ mode }); }}>
          {mode === 'image' ? 'Logo or image' : 'Custom text'}
        </button>)}
      </div>
      {d.mode === 'image' ? <div>
        <input ref={input} hidden type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp"
          onChange={e => { void upload(e.target.files?.[0]); e.target.value = ''; }} />
        <button onClick={() => input.current?.click()}
          onDragOver={e => { e.preventDefault(); setOver(true); }}
          onDragLeave={() => setOver(false)}
          onDrop={e => { e.preventDefault(); setOver(false); void upload(e.dataTransfer.files[0]); }}
          className={'flex w-full cursor-pointer flex-col items-center gap-1 rounded-xl border border-dashed p-4 text-xs hover:border-orange-500 ' +
            (over ? 'border-orange-500 bg-orange-50' : 'border-slate-300 bg-slate-50')}>
          <UploadCloud size={22} className="text-[#F26522]" />
          <strong className="max-w-full truncate">{busy ? 'Reading image…' : d.image?.name || 'Drop artwork here or browse'}</strong>
          <span className="text-[11px] text-slate-600">{d.image ? 'Click or drop to replace' : 'PNG, JPG, WebP or SVG · Up to 10 MB'}</span>
        </button>
        {error && <p role="alert" className="mt-2 text-xs text-red-700">{error}</p>}
        {d.image && <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
          <span>{d.image.vector ? 'SVG vector' : d.image.source.naturalWidth + ' × ' + d.image.source.naturalHeight + ' px'}</span>
          <button className="flex cursor-pointer items-center gap-1 text-red-700" onClick={() => { request.current++; setBusy(false); setError(''); update({ image: null }); }}><Trash2 size={14}/>Remove</button>
        </div>}
        {d.image && <button className={chip + ' mt-2'} disabled={busy} onClick={async () => {
          if (!d.image) return;
          const id = ++request.current;
          setBusy(true);
          setError('');
          try {
            const image = await cutBackground(d.image);
            if (id === request.current) update({ image, trim: true });
          } catch {
            if (id === request.current) setError('No clear background found. Try an image with a solid border.');
          } finally {
            if (id === request.current) setBusy(false);
          }
        }}>Remove background</button>}
        {d.image?.bounds && <label className="mt-2 flex cursor-pointer items-center gap-2 text-xs">
          <input type="checkbox" checked={d.trim} className="accent-[#F26522]"
            onChange={e => update({ trim: e.target.checked })}/>
          Trim transparent edges
        </label>}
        {d.image && !d.image.vector && Math.max(d.image.source.naturalWidth, d.image.source.naturalHeight) < d.size * 10 &&
          <p className="mt-2 text-xs text-amber-800">This image may look soft at this size. Try a larger original or an SVG.</p>}
      </div> : <div className="flex gap-2">
        <input aria-label="Artwork text" maxLength={32} value={d.text} onChange={e => update({ text: e.target.value })}
          className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 text-sm" placeholder="Your text" />
        <select aria-label="Typeface" className="rounded-lg border border-slate-200 p-2 text-xs" value={d.font} onChange={e => update({ font: e.target.value })}>
          {['Arial','Georgia','Impact','monospace'].map(f => <option key={f}>{f}</option>)}
        </select>
        <input type="color" aria-label="Text color" className="h-10 w-10 cursor-pointer" value={d.color} onChange={e => update({ color: e.target.value })}/>
      </div>}
      {hasArt(d) ? <>
        {d.anchor ? <div className="flex items-center justify-between rounded-lg bg-orange-50 px-3 py-2 text-xs">
          Placed on garment
          <button className={chip} onClick={()=>update({anchor:undefined})}>Return to print area</button>
        </div> : <div className="flex gap-4 rounded-xl border border-slate-200 p-3">
          <canvas ref={preview} aria-label="Print area" onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
            onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e); }}
            style={{ backgroundColor: body }} className="aspect-[4/5] w-[40%] self-center touch-none rounded-md border border-dashed border-slate-400 cursor-move" />
          <div className="min-w-0 flex-1 space-y-2">
            <p className="flex items-center gap-1 text-xs font-semibold"><Move size={14}/> Drag to position</p>
            <div className="grid grid-cols-2 gap-1.5">
              {([['Left',22,16,28],['Right',78,16,28],['Center',50,24,46],['Large',50,42,85]] as const).map(([name,x,y,size]) =>
                <button key={name} className={chip + ' px-1'} onClick={() => update({x,y,size})}>{name}</button>)}
            </div>
            <button className="flex cursor-pointer items-center gap-1 text-xs text-slate-600" onClick={() => {
              const {x,y,size,angle,opacity} = defaults[side];
              update({x,y,size,angle,opacity});
            }}><RotateCcw size={13}/>Reset layout</button>
          </div>
        </div>}
        <div className="grid grid-cols-2 gap-x-5 gap-y-2">
          {([['size','Size',8,96],['angle','Rotation',-180,180],['x','Horizontal',0,100],['y','Vertical',0,100],['opacity','Opacity',10,100]] as const).filter(([key])=>!d.anchor || (key!=="x" && key!=="y")).map(([key,title,min,max]) =>
            <label key={key} className={'text-xs font-medium ' + (key === 'opacity' ? 'col-span-2' : '')}>
              {title}<span className="float-right tabular-nums text-slate-500">{d[key]}{key === 'angle' ? '°' : '%'}</span>
              <input className="mt-1 block w-full cursor-pointer accent-[#F26522]" type="range" min={min} max={max}
                value={d[key]} onChange={e => update({ [key]: Number(e.target.value) })}/>
            </label>)}
        </div>
      </> : <p className="text-xs leading-5 text-slate-600">Place a separate design on each side. Use a transparent PNG or SVG for a clean logo.</p>}
    </section>
  );
}
