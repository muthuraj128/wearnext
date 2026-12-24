import * as THREE from 'three';
import {drawPrint, type Design} from './ArtworkEditor';

export type Anchor = {piece:string; triangle:number; weights:number[]};
export const printable = (o:THREE.Object3D):o is THREE.Mesh => o instanceof THREE.Mesh && !!o.name;

// Store barycentric coordinates on a named panel. The print follows the
// panel's vertices as the cloth deforms, without baking in the camera pose.
export function pickSurface(ray:THREE.Raycaster,group:THREE.Group):Anchor|undefined {
  const hit=ray.intersectObjects(group.children.filter(printable),false)[0];
  if(!hit?.face || hit.faceIndex==null || !(hit.object instanceof THREE.Mesh)) return;
  const {a,b,c}=hit.face;
  const position=hit.object.geometry.attributes.position;
  const vertex=(n:number)=>new THREE.Vector3().fromBufferAttribute(position,n);
  const weights=new THREE.Triangle(vertex(a),vertex(b),vertex(c))
    .getBarycoord(hit.object.worldToLocal(hit.point),new THREE.Vector3());
  if(weights) return {piece:hit.object.name,triangle:hit.faceIndex,weights:weights.toArray()};
}

export function projectPrint(group:THREE.Group,d:Design,order:number) {
  const anchor=d.anchor;
  if(!anchor) return;
  const panel=group.children.filter(printable).find(o=>o.name===anchor.piece);
  if(!panel) return;
  const geometry=panel.geometry as THREE.BufferGeometry;
  const index=geometry.index;
  if(!index || anchor.triangle*3+2>=index.count) return;
  const {position,normal}=geometry.attributes;
  const center=new THREE.Vector3(), direction=new THREE.Vector3(),p=new THREE.Vector3();
  for(let i=0;i<3;i++){
    const id=index.getX(anchor.triangle*3+i);
    center.addScaledVector(p.fromBufferAttribute(position,id),anchor.weights[i]);
    direction.addScaledVector(p.fromBufferAttribute(normal,id),anchor.weights[i]);
  }
  center.multiply(group.scale);
  direction.divide(group.scale).normalize();
  const right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),direction);
  if(right.lengthSq()<.001) right.set(1,0,0);
  right.normalize();
  const up=new THREE.Vector3().crossVectors(direction,right);
  const print=geometry.clone();
  const selected:number[]=[];
  const depths=new Float32Array(position.count);
  for(let i=0;i<position.count;i++){
    p.fromBufferAttribute(position,i).multiply(group.scale).sub(center);
    depths[i]=p.dot(direction);
    print.attributes.uv.setXY(i,.5+p.dot(right)/1.1,.5+p.dot(up)/1.375);
  }
  // Exclude the far side of curved or folded panels.
  for(let i=0;i<index.count;i+=3) {
    const a=index.getX(i),b=index.getX(i+1),c=index.getX(i+2);
    if(Math.abs(depths[a])>.23 || p.fromBufferAttribute(normal,a).dot(direction)<.06) continue;
    selected.push(a,b,c);
  }
  print.setIndex(selected);
  const canvas=document.createElement('canvas');
  drawPrint(canvas,[{...d,x:50,y:50}]);
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=8;
  const ink=new THREE.MeshStandardMaterial({map,transparent:true,depthWrite:false,
    polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3,roughness:.8});
  const mesh=new THREE.Mesh(print,ink);
  mesh.renderOrder=order+1;
  mesh.receiveShadow=true;
  group.add(mesh);
  return ()=>{group.remove(mesh);map.dispose();ink.dispose();print.dispose();};
}
