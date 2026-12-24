import {pickSurface,projectPrint,type Anchor} from './surfacePrint';
import {addLabel,labelView} from './labelDetails';
import { drawPrint, hasArt, zones, type Prints, type PrintSide } from './ArtworkEditor';
import { knitMaps } from './fabric';
import { tailor } from './garment';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { download } from './studio';
import { Download, Pause, Play, RotateCcw } from 'lucide-react';
import type { TShirtConfig } from '../data/customization';

interface TShirt3DViewerProps {
  placing:boolean;
  place:(a:Anchor)=>void;
  stopPlacing:()=>void;
  inspect: 'labels'|'fabric'|null;
  config: TShirtConfig;
  prints: Prints;
  editing: PrintSide | null;
  select: (index:number)=>void;
  move: (index:number,x:number,y:number)=>void;
}

type CameraView = 'front' | 'angle' | 'back' | 'side';

export function TShirt3DViewer({ config, prints, editing, select, move, inspect, placing, place, stopPlacing }: TShirt3DViewerProps) {
  const placementPointer=useRef<number|null>(null);
  const dirty = useRef(true);
  const capture = useRef<()=>void>(()=>{});
  const drag = useRef<{id:number; index:number; x:number; y:number} | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const shirtGroupRef = useRef<THREE.Group | null>(null);
  const targetCamPosRef = useRef<THREE.Vector3 | null>(null);
  const layers = useRef<Partial<Record<PrintSide, THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>>>>({});
  const [autoRotate, setAutoRotate] = useState(false);
  const [activeView, setActiveView] = useState<CameraView>('front');

  const autoRotateRef = useRef(autoRotate);
  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  // Initialize Three.js scene once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.36, 5.55);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(THREE.MathUtils.clamp(window.devicePixelRatio, 1.5, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.addEventListener('change', () => { dirty.current = true; });
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = .62;
    controls.maxDistance = 8.4;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.78;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.05;
    controls.target.set(0, -0.05, 0);
    controls.addEventListener('start', () => {
      targetCamPosRef.current = null;
    });
    controlsRef.current = controls;

    // Crisp studio lighting rig
    const hemi = new THREE.HemisphereLight(0xffffff, 0xaaaab0, 0.48);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfffdfb, 2.85);
    key.position.set(4.8, 6, 4.5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 4, far: 13 });
    key.shadow.camera.updateProjectionMatrix();
    key.shadow.normalBias = 0.009;
    key.shadow.bias = -0.0003;
    key.shadow.radius = 4;
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xe8eeff, 0.34);
    fill.position.set(-5, 1, 4);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xfffafa, 2.35);
    rim.position.set(-2, 3, -5.5);
    scene.add(rim);

    const shirtGroup = new THREE.Group();
    scene.add(shirtGroup);
    shirtGroupRef.current = shirtGroup;

    capture.current = () => {
      const size = renderer.getSize(new THREE.Vector2());
      const ratio = renderer.getPixelRatio();
      renderer.setPixelRatio(1);
      renderer.setSize(Math.min(3840,Math.round(1920 * camera.aspect)),Math.min(1920,Math.round(3840/camera.aspect)),false);
      renderer.render(scene,camera);
      renderer.domElement.toBlob(blob => {
        if (blob) download(blob,'WearNext-mockup.png');
      });
      renderer.setPixelRatio(ratio);
      renderer.setSize(size.x,size.y);
      renderer.render(scene,camera);
    };

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 500;
      dirty.current = true;
      camera.aspect = w / h;
      camera.zoom = Math.min(1, camera.aspect * 1.12);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);


      if (targetCamPosRef.current) {
        const goal = targetCamPosRef.current;
        const orbit = new THREE.Spherical().setFromVector3(camera.position);
        const delta = Math.atan2(goal.x, goal.z) - orbit.theta;
        orbit.theta += .13 * Math.atan2(Math.sin(delta), Math.cos(delta));
        orbit.radius = THREE.MathUtils.lerp(orbit.radius, goal.length(), .13);
        orbit.phi = THREE.MathUtils.lerp(orbit.phi, Math.acos(goal.y / goal.length()), .13);
        camera.position.setFromSpherical(orbit);
        if (camera.position.distanceTo(targetCamPosRef.current) < 0.01) {
          camera.position.copy(goal);
          targetCamPosRef.current = null;
        }
      }
      controls.update();
      if (dirty.current) {
        renderer.render(scene, camera);
        dirty.current = false;
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();

      shirtGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      key.shadow.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Rebuild 3D garment cleanly whenever customization config updates
  useEffect(() => {
    const group = shirtGroupRef.current;
    if (!group) return;

    // Dispose previous meshes
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else {
          child.material.dispose();
        }
      }
    }

    const maps = knitMaps(config.fabricId);
    const surfaces = tailor(group, config, maps);
    const releaseLabel = addLabel(group,config,inspect==='labels');
    for (const side of zones) {
      const geometry = surfaces[side];
      if (!geometry) continue;
      const texture = new THREE.CanvasTexture(document.createElement('canvas'));
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
      const ink = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: { embroidery: .9, 'screen-print': .76, dtf: .55, 'heat-transfer': .38 }[config.logoMethod],
        normalMap: config.logoMethod === 'embroidery' ? maps.normalMap : null,
        normalScale: new THREE.Vector2(.7,.7),
        transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
      });
      const layer = new THREE.Mesh(geometry, ink);
      layer.receiveShadow = true;
      layers.current[side] = layer;
      group.add(layer);
    }
    return () => {
      for (const layer of Object.values(layers.current)) layer.material.map?.dispose();
      layers.current = {};
      releaseLabel?.();
      maps.map.dispose();
      maps.normalMap.dispose();
    };
  }, [config, inspect]);

  useEffect(() => {
    const group=shirtGroupRef.current;
    if(!group) return;
    const dispose:Array<()=>void>=[];
    dirty.current=true;
    for (const side of zones) {
      prints[side].forEach((design,i)=>{
        if(!design.anchor || !hasArt(design)) return;
        const release=projectPrint(group,design,i);
        if(release) dispose.push(release);
      });
      const layer = layers.current[side];
      if (!layer) continue;
      if (layer.userData.stack === prints[side]) continue;
      layer.userData.stack = prints[side];
      dirty.current = true;
      const regular=prints[side].filter(d=>!d.anchor);
      layer.visible = regular.some(hasArt);
      const map = layer.material.map;
      if (layer.visible && map) {
        drawPrint(map.image as HTMLCanvasElement, regular);
        map.needsUpdate = true;
      }
    }
    return ()=>dispose.forEach(fn=>fn());
  }, [prints, config, inspect]);

  const setView = (view: CameraView) => {
    setActiveView(view);
    setAutoRotate(false);
    controlsRef.current?.target.set(0,-.05,0);
    const distance = config.collarStyle==='hood' ? 6.08 : 5.55;
    const theta = { front: 0, angle: -Math.PI / 4, side: Math.PI / 2, back: Math.PI }[view];
    targetCamPosRef.current = new THREE.Vector3(distance * Math.sin(theta), .36, distance * Math.cos(theta));
  };

  const previousDetail=useRef(false);
  const detailLabel=inspect==='labels'?config.labelType:null;
  useEffect(()=>{
    const camera=cameraRef.current,controls=controlsRef.current;
    if (!camera || !controls) return;
    if (inspect) {
      setAutoRotate(false);
      setActiveView('front');
      targetCamPosRef.current=null;
      const detail=detailLabel ? labelView(detailLabel) :
        {target:new THREE.Vector3(.32,.09,.41),offset:new THREE.Vector3(.14,.09,.91)};
      controls.target.copy(detail.target);
      camera.position.copy(detail.target).add(detail.offset);
      controls.update();
      dirty.current=true;
    } else if(previousDetail.current) setView('front');
    previousDetail.current=!!inspect;
  },[inspect,detailLabel]);

  useEffect(() => {
    if (!editing) return;
    if (editing==='front'||editing==='back') setView(editing);
    else {
      setView('side');
      targetCamPosRef.current = new THREE.Vector3(editing.startsWith('left') ? 6 : -6, editing.endsWith('Shoulder') ? 1.9 : .45, 0);
    }
    const camera = cameraRef.current;
    if (camera && targetCamPosRef.current) {
      camera.position.copy(targetCamPosRef.current);
      targetCamPosRef.current = null;
      controlsRef.current?.update();
    }
  }, [editing,config.collarStyle]);

  function hit(e:React.PointerEvent<HTMLDivElement>) {
    const layer = editing && layers.current[editing];
    if (!layer?.visible || !cameraRef.current) return;
    const rect=e.currentTarget.getBoundingClientRect();
    const ray=new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2((e.clientX-rect.left)*2/rect.width-1,
      1-(e.clientY-rect.top)*2/rect.height),cameraRef.current);
    return ray.intersectObject(layer,false)[0]?.uv;
  }
  function positionArt(e:React.PointerEvent<HTMLDivElement>) {
    const group=shirtGroupRef.current,camera=cameraRef.current;
    if(!camera||!group) return false;
    const r=e.currentTarget.getBoundingClientRect();
    const ray=new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height),camera);
    const anchor=pickSurface(ray,group);
    if(!anchor) return false;
    place(anchor);
    return true;
  }
  function beginDrag(e:React.PointerEvent<HTMLDivElement>) {
    if (!editing || !e.isPrimary || e.button!==0) return;
    if(placing && positionArt(e)){
      e.stopPropagation();
      placementPointer.current=e.pointerId;
      e.currentTarget.setPointerCapture(e.pointerId);
      setAutoRotate(false);
      targetCamPosRef.current=null;
      return;
    }
    const uv=hit(e);
    if (!uv || uv.x<0 || uv.x>=1 || uv.y<=0 || uv.y>1) return;
    const mask=document.createElement('canvas');
    const stack=prints[editing];
    for(let i=stack.length-1;i>=0;i--) {
      if (stack[i].anchor || !hasArt(stack[i])) continue;
      drawPrint(mask,[stack[i]]);
      if (!mask.getContext('2d')!.getImageData(uv.x*mask.width,(1-uv.y)*mask.height,1,1).data[3]) continue;
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current={id:e.pointerId,index:i,x:stack[i].x-100*uv.x,y:stack[i].y+100*uv.y};
      setAutoRotate(false);
      targetCamPosRef.current=null;
      select(i);
      break;
    }
  }
  return (
    <div className="relative flex h-full w-full flex-col">
      {/* Interactive WebGL 3D Stage filling full available studio height */}
      <div
        ref={containerRef}
        onPointerDownCapture={beginDrag}
        onPointerMoveCapture={e=>{
          if(placementPointer.current===e.pointerId){positionArt(e);return;}
          const active=drag.current;
          if (active?.id!==e.pointerId) return;
          const uv=hit(e);
          const clamp=(v:number)=>Math.round(THREE.MathUtils.clamp(v,0,100));
          if(uv) move(active.index,clamp(active.x+uv.x*100),clamp(active.y-uv.y*100));
        }}
        onLostPointerCapture={()=>{
          drag.current=null;
          if(placementPointer.current!==null) stopPlacing();
          placementPointer.current=null;
        }}
        style={{cursor:placing?'crosshair':undefined}}
        className="relative min-h-[320px] w-full flex-1 cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D customizable T-shirt preview"
      />

      {/* Floating Compact Camera Controls at bottom of canvas */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center gap-1.5 pb-3 pt-1">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#0B1F3A]/10 bg-white/80 p-1 shadow-[0_6px_24px_rgba(11,31,58,0.08)] backdrop-blur-md">
          {(['front', 'angle', 'side', 'back'] as CameraView[]).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-all duration-200 ${
                activeView === v
                  ? 'bg-[#0B1F3A] text-white shadow-sm'
                  : 'text-[#4B5C70] hover:bg-[#F1F5FA] hover:text-[#0B1F3A]'
              }`}
            >
              {v}
            </button>
          ))}

          <button className="inline-flex cursor-pointer items-center gap-1 px-2 text-xs font-semibold" onClick={()=>capture.current()} title="Download current view">
            <Download size={15}/> PNG
          </button>
          <span className="mx-0.5 h-4 w-px bg-[#0B1F3A]/12" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setAutoRotate((p) => !p)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] transition-colors hover:bg-[#F1F5FA]"
          >
            {autoRotate ? <Pause className="h-3 w-3 text-[#F26522]" /> : <Play className="h-3 w-3 text-[#F26522]" />}
            {autoRotate ? 'Pause' : 'Spin'}
          </button>

          <button
            type="button"
            onClick={() => {
              setView('front');
              setAutoRotate(false);
            }}
            aria-label="Reset camera view"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#0B1F3A] transition-colors hover:bg-[#F1F5FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="text-[10px] font-medium tracking-wide text-white/65">
          {placing?'Tap the fabric to place the selected design':'Drag 360° · Scroll to zoom'}
        </p>
      </div>
    </div>
  );
}
