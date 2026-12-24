import {useMemo} from 'react';
import {Sparkles} from 'lucide-react';
import {FABRIC_SHADES, type TShirtConfig} from '../data/customization';
import {hasArt, type Prints} from './ArtworkEditor';

type RGB = number[];
const rgb=(hex:string)=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
const dist=(a:RGB,b:RGB)=>a.reduce((v,x,i)=>v+(x-b[i])**2,0);
const catalog=FABRIC_SHADES.map(shade=>({...shade,values:rgb(shade.hex)}));
function nearest(color:RGB) {
  return catalog.reduce((a,b)=>dist(color,a.values)<dist(color,b.values)?a:b);
}

// Fit a small k-means model to the customer's artwork, entirely on device.
function learnPalette(samples:RGB[]) {
  const centers=[samples[0]];
  const error=(p:RGB)=>Math.min(...centers.map(c=>dist(p,c)));
  while(centers.length<3) {
    const point=samples.reduce((a,b)=>error(a)>error(b)?a:b);
    if(error(point)<400) break;
    centers.push(point);
  }
  let counts:number[]=[];
  for(let n=0;n<8;n++){
    counts=centers.map(()=>0);
    const sums=centers.map(()=>[0,0,0]);
    for(const p of samples) {
      const i=centers.reduce((best,c,j)=>dist(p,c)<dist(p,centers[best])?j:best,0);
      counts[i]++;
      p.forEach((v,k)=>sums[i][k]+=v);
    }
    sums.forEach((sum,i)=>{if(counts[i]) centers[i]=sum.map(v=>v/counts[i]);});
  }
  return centers.map((color,i)=>({color,count:counts[i]})).sort((a,b)=>b.count-a.count);
}

function recommend(config:TShirtConfig,prints:Prints) {
  const samples:RGB[]=[];
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=32;
  const ctx=canvas.getContext('2d',{willReadFrequently:true})!;
  const designs=Object.values(prints).flat().filter(hasArt);
  for(const d of designs.slice(0,12)){
    if(d.mode==='text') {
      for(let i=0;i<100;i++) samples.push(rgb(d.color));
    } else if(d.image){
      ctx.clearRect(0,0,32,32);
      ctx.drawImage(d.image.source,0,0,32,32);
      const pixels=ctx.getImageData(0,0,32,32).data;
      for(let i=0;i<pixels.length;i+=4) if(pixels[i+3]>100) samples.push([pixels[i],pixels[i+1],pixels[i+2]]);
    }
  }
  const artwork=!!samples.length;
  if(!artwork) {
    const current=rgb(config.bodyColor);
    for(const swatch of catalog) if(dist(current,swatch.values)<20000) samples.push(swatch.values);
    samples.push(current,current,current,rgb(config.sleevesColor),rgb(config.collarColor));
  }
  const clusters=learnPalette(samples);
  const main=clusters[0].color;
  const contrast=(p:RGB)=>Math.min(...clusters.map(c=>dist(p,c.color)));
  const base=catalog.reduce((a,b)=>contrast(a.values)>contrast(b.values)?a:b);
  const accent=nearest(main);
  const second=nearest(clusters[1]?.color ?? main.map(v=>255-v));
  const light=nearest([249,249,249]),dark=nearest([14,27,48]);
  const neutral=contrast(light.values)>contrast(dark.values)?light:dark;
  return {artwork,ideas:[
    {title:'Contrast',body:base,sleeve:accent,trim:second},
    {title:'Studio',body:neutral,sleeve:neutral,trim:accent},
    {title:'Team',body:neutral,sleeve:second,trim:accent},
  ]};
}
export function PaletteIdeas({config,prints,apply}:{config:TShirtConfig;prints:Prints;apply:(patch:Partial<TShirtConfig>)=>void}) {
  const {artwork,ideas}=useMemo(()=>recommend(config,prints),[config,prints]);
  return <div className="mb-4 rounded-xl border border-slate-200 p-3">
    <div className="flex items-center gap-2 text-xs font-semibold"><Sparkles size={15} color="#F26522"/> AI color suggestions</div>
    <p className="my-2 text-[11px] text-slate-500">Based on {artwork?'your artwork':'nearby fabric shades'}. Select a palette to try it.</p>
    <div className="grid grid-cols-3 gap-2">
      {ideas.map(({title,body,sleeve,trim})=><button key={title} title={[body,sleeve,trim].map(s=>s.name).join(' / ')}
        className="cursor-pointer rounded-lg border border-slate-200 p-1.5 text-xs hover:border-orange-500"
        onClick={()=>apply({bodyColor:body.hex,sleevesColor:sleeve.hex,collarColor:trim.hex,cuffsColor:trim.hex,innerColor:trim.hex})}>
        <span className="mb-1 flex h-5 overflow-hidden rounded">{[body,sleeve,trim].map((s,i)=><span key={i} className="flex-1" style={{background:s.hex}}/>)}</span>{title}
      </button>)}
    </div>
  </div>;
}
