import * as THREE from 'three';
import { LABEL_OPTIONS, type TShirtConfig } from '../data/customization';

export const labelNotes = [
  'Satin patch sewn into the inside back neck',
  'Brand mark printed inside the back neck',
  'Swing tag attached to the front neckline',
  'Care tab sewn into the lower side seam',
  'Packaging preview with a frosted seal and brand sticker',
];

export function labelView(label:string) {
  const i=LABEL_OPTIONS.indexOf(label);
  const target=i===2?[.29,.67,.57]:i===3?[-.67,-1.07,.22]:i===4?[0,0,0]:[0,1.17,-.28];
  const offset=i===2?[.13,.15,1.32]:i===3?[-.36,0,1.12]:i===4?[0,0,6.2]:[0,.89,1.06];
  return {target:new THREE.Vector3(...target),offset:new THREE.Vector3(...offset)};
}

export function addLabel(group:THREE.Group,config:TShirtConfig,inspect:boolean) {
  const i=LABEL_OPTIONS.indexOf(config.labelType);
  if(i<0 || (i===4&&!inspect)) return;
  const canvas=document.createElement('canvas');
  const tall=i===2||i===3;
  canvas.width=768;
  canvas.height=tall?1056:320;
  const ctx=canvas.getContext('2d')!;
  const navy='#0b1f3a', white='#fffdf9';
  const paper=i===2?navy:white;
  const ink=i===2?white:navy;
  if(i!==1){
    ctx.fillStyle=paper;
    ctx.fillRect(0,0,768,canvas.height);
    ctx.strokeStyle=i===2?'#ffffff66':'#98a0a9';
    ctx.lineWidth=3;
    ctx.setLineDash([12,9]);
    ctx.strokeRect(15,15,738,canvas.height-30);
    if(i===0||i===3) {
      ctx.fillStyle='#1f304811';
      for(let y=0;y<canvas.height;y+=4) ctx.fillRect(0,y,768,1);
    }
  }
  const line=(text:string,y:number,size:number,color=ink)=>{
    ctx.font='bold '+size+'px Arial';
    ctx.textAlign='center';
    ctx.fillStyle=color;
    ctx.fillText(text,384,y,i===3?565:692);
  };
  const top=tall?292:151;
  line('WearNEXT',top,119,i===1?white:ink);
  ctx.fillStyle='#f26522';
  ctx.fillRect(305,top+34,158,10);
  line(i===3?'CARE   /   SIZE':i===2?'SIGNATURE SERIES':i===4?'PACKED FOR YOU':'F A B S',top+116,46,i===1?white:ink);
  if(tall) {
    line(i===2?'WX':'M',710,185);
    line(i===2?'WEARNEXT FABS':'SIZE SAMPLE',884,46);
  }
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=8;
  const material=new THREE.MeshStandardMaterial({map,transparent:i===1,roughness:i===0?.52:.84,side:THREE.DoubleSide});
  const tag=new THREE.Mesh(new THREE.PlaneGeometry(tall?.32:.46,tall?.352:.152),material);
  group.add(tag);
  const cordMaterial=new THREE.MeshStandardMaterial({color:'#665447'});
  if(i===2) {
    tag.position.set(.37,.67,.575);
    tag.rotation.z=-.16;
    const eye=new THREE.Mesh(new THREE.TorusGeometry(.014,.004,8,28),cordMaterial);
    eye.position.set(.395,.82,.58);
    const cord=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(.2,1.15,.29),new THREE.Vector3(.28,1.01,.48),eye.position,
      new THREE.Vector3(.35,1.02,.48),new THREE.Vector3(.22,1.15,.29),
    ]),44,.004,6),cordMaterial);
    group.add(eye,cord);
  } else if(i===3) {
    const edge={regular:.97,relaxed:1.08,slim:.86,athletic:.91}[config.fitStyle];
    tag.position.set(-edge-.013,-1.075,.225);
    tag.rotation.z=.08;
  } else if(i===4) {
    const film=new THREE.Mesh(new THREE.BoxGeometry(3.95,3.42,1.36),
      new THREE.MeshStandardMaterial({color:0xeaf4ff,transparent:true,opacity:.21,roughness:.42,depthWrite:false}));
    film.renderOrder=4;
    group.add(film);
    const seal=new THREE.MeshStandardMaterial({color:0xd6e0eb,transparent:true,opacity:.6});
    for(const y of [1.53,1.56,-1.65]) {
      const strip=new THREE.Mesh(new THREE.BoxGeometry(3.95,.014,.01),seal);
      strip.position.set(0,y,.69);
      group.add(strip);
    }
    tag.position.set(.89,-1.14,.71);
    tag.scale.setScalar(1.6);
  } else {
    tag.position.set(0,1.175,-.266);
    tag.rotation.x=-.58;
    if(i===1) material.emissive.setHex(0x999999);
  }
  return ()=>map.dispose();
}
