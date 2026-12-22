import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Pause, Play, RotateCcw } from 'lucide-react';
import type { TShirtConfig } from '../data/customization';

interface TShirt3DViewerProps {
  config: TShirtConfig;
}

type CameraView = 'front' | 'back' | 'side';

function createFabricBumpTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  // Honeycomb / pique micro-weave grid
  const step = 8;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const offset = (y / step) % 2 === 0 ? 0 : step / 2;
      const gx = (x + offset) % size;
      ctx.fillStyle = '#b4b4b4';
      ctx.beginPath();
      ctx.ellipse(gx, y + 2, 2.2, 1.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#525252';
      ctx.beginPath();
      ctx.ellipse((gx + 4) % size, y + 6, 1.8, 1.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.needsUpdate = true;
  return tex;
}

function createChestLogoTexture(
  logoText: string,
  logoImageUrl: string | null,
  bodyColor: string,
  method: TShirtConfig['logoMethod'],
  onReady?: () => void,
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const drawFallbackText = () => {
    ctx.clearRect(0, 0, size, size);
    const clean = logoText.trim().slice(0, 6);
    if (!clean) return;

    // Choose crisp contrast ink automatically against bodyColor
    const col = new THREE.Color(bodyColor);
    const lum = 0.299 * col.r + 0.587 * col.g + 0.114 * col.b;
    const primaryInk = lum > 0.58 ? '#0B1F3A' : '#FFFFFF';
    const accentInk = '#F26522';

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (method === 'embroidery') {
      ctx.shadowColor = 'rgba(0,0,0,0.28)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 3;
    }

    if (clean.toUpperCase() === 'WX') {
      // Crisp custom WearNEXT emblem mirroring brochure mark
      ctx.font = 'italic 900 170px Inter, Arial, sans-serif';
      ctx.fillStyle = primaryInk;
      ctx.fillText('W', size * 0.4, size * 0.46);
      ctx.fillStyle = accentInk;
      ctx.fillText('X', size * 0.65, size * 0.46);
      ctx.font = '700 34px Inter, Arial, sans-serif';
      ctx.fillStyle = primaryInk;
      ctx.letterSpacing = '6px';
      ctx.fillText('WEARNEXT', size * 0.5, size * 0.72);
    } else {
      const fontSize = clean.length <= 2 ? 175 : clean.length <= 4 ? 128 : 96;
      ctx.font = `800 ${fontSize}px Inter, Arial, sans-serif`;
      ctx.fillStyle = primaryInk;
      ctx.fillText(clean.toUpperCase(), size * 0.5, size * 0.48);
      ctx.fillStyle = accentInk;
      ctx.fillRect(size * 0.26, size * 0.68, size * 0.48, 12);
    }

    if (method === 'embroidery') {
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 2;
    }
  };

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  if (logoImageUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.clearRect(0, 0, size, size);
      const scale = Math.min((size * 0.8) / img.width, (size * 0.8) / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      if (method === 'embroidery') {
        ctx.shadowColor = 'rgba(0,0,0,0.22)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetY = 3;
      }
      ctx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
      tex.needsUpdate = true;
      onReady?.();
    };
    img.onerror = () => {
      drawFallbackText();
      tex.needsUpdate = true;
      onReady?.();
    };
    img.src = logoImageUrl;
  } else if (logoText.trim().toUpperCase() === 'WX') {
    // Load the official WearNEXT Fabs logo automatically matched to fabric brightness
    const col = new THREE.Color(bodyColor);
    const lum = 0.299 * col.r + 0.587 * col.g + 0.114 * col.b;
    const officialSrc = lum > 0.5 ? '/assets/wearnext-logo.png' : '/assets/wearnext-logo-light.png';
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, size, size);
      const scale = Math.min((size * 0.88) / img.width, (size * 0.88) / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      if (method === 'embroidery') {
        ctx.shadowColor = 'rgba(0,0,0,0.25)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 2;
      }
      ctx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
      tex.needsUpdate = true;
      onReady?.();
    };
    img.onerror = () => {
      drawFallbackText();
      tex.needsUpdate = true;
      onReady?.();
    };
    img.src = officialSrc;
  } else {
    drawFallbackText();
    tex.needsUpdate = true;
  }

  return tex;
}

function createTorsoGeometry(fit: TShirtConfig['fitStyle']): THREE.BufferGeometry {
  const segR = 56;
  const segY = 38;
  const height = 2.65;
  const yBottom = -1.42;

  const waistScale = fit === 'slim' ? 0.81 : fit === 'relaxed' ? 0.94 : fit === 'athletic' ? 0.85 : 0.87;
  const chestScale = fit === 'slim' ? 0.96 : fit === 'relaxed' ? 1.07 : fit === 'athletic' ? 1.08 : 1.01;
  const shoulderScale = fit === 'athletic' ? 1.14 : fit === 'relaxed' ? 1.12 : 1.08;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY; // 0 bottom -> 1 top shoulder/neck
    const yBase = yBottom + v * height;

    // Smooth torso profile width (rx) and depth (rz)
    let rx: number;
    let rz: number;
    if (v < 0.35) {
      // Hem to waist taper
      const t = v / 0.35;
      rx = THREE.MathUtils.lerp(0.92 * chestScale, waistScale, Math.sin((t * Math.PI) / 2));
      rz = THREE.MathUtils.lerp(0.42, 0.39, t);
    } else if (v < 0.78) {
      // Waist to chest / underarm flare
      const t = (v - 0.35) / 0.43;
      rx = THREE.MathUtils.lerp(waistScale, chestScale, t * t * (3 - 2 * t));
      rz = THREE.MathUtils.lerp(0.39, 0.49, Math.sin((t * Math.PI) / 2));
    } else {
      // Upper chest curving smoothly inward toward neck collar opening
      const t = (v - 0.78) / 0.22;
      rx = THREE.MathUtils.lerp(chestScale, 0.41, Math.pow(t, 0.85)) * (1 + (shoulderScale - 1.08) * (1 - t));
      rz = THREE.MathUtils.lerp(0.49, 0.34, t * t);
    }

    for (let ir = 0; ir <= segR; ir++) {
      const u = ir / segR;
      const angle = u * Math.PI * 2; // 0 = front (+Z), pi/2 = right (+X), pi = back (-Z)
      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);

      // Subtle drape fold modulation fading near upper chest
      const drapeAmp = 0.015 * (1 - Math.pow(v, 1.4));
      const drape =
        Math.sin(angle * 7 + v * 2.5) * drapeAmp +
        Math.cos(angle * 4 - v * 1.8) * (drapeAmp * 0.6);

      // Slightly fuller chest & flatter back
      const frontBulge = cosA > 0 ? 1 + 0.08 * Math.sin(v * Math.PI) * cosA : 0.94;
      const x = sinA * (rx + drape);
      const z = cosA * (rz * frontBulge + drape * 0.7);

      // Scoop front neckline smoothly near top edge
      let y = yBase;
      if (v > 0.84) {
        const neckFactor = (v - 0.84) / 0.16;
        const frontDip = Math.max(0, cosA) * 0.16 * neckFactor;
        const backDip = Math.max(0, -cosA) * 0.04 * neckFactor;
        y -= frontDip + backDip;
      }

      // Slight rounded lower hem curve
      if (v < 0.08) {
        const hemFactor = (0.08 - v) / 0.08;
        y -= 0.025 * hemFactor * Math.cos(angle * 2);
      }

      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  for (let iy = 0; iy < segY; iy++) {
    for (let ir = 0; ir < segR; ir++) {
      const a = iy * (segR + 1) + ir;
      const b = a + 1;
      const c = a + (segR + 1);
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createSleeveGeometry(side: -1 | 1, isFull: boolean): THREE.BufferGeometry {
  const segR = 32;
  const segL = isFull ? 28 : 18;
  const length = isFull ? 1.98 : 0.86;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let il = 0; il <= segL; il++) {
    const t = il / segL;
    // Slight natural downward droop and forward curve on full sleeve
    const dist = t * length;
    const angle = THREE.MathUtils.lerp(0.84, isFull ? 1.24 : 0.96, Math.pow(t, 0.75));
    const cx = side * (0.85 + Math.sin(angle) * dist * 0.88);
    const cy = 0.72 - Math.cos(angle) * dist * 0.98 - t * t * (isFull ? 0.25 : 0.08);
    const cz = isFull ? t * t * 0.22 - 0.02 : -0.02;

    const rX = THREE.MathUtils.lerp(0.41, isFull ? 0.2 : 0.3, t);
    const rZ = THREE.MathUtils.lerp(0.39, isFull ? 0.2 : 0.29, t);

    // Direction tangent for orthonormal ring
    const dir = new THREE.Vector3(
      side * Math.sin(angle) * 0.88,
      -Math.cos(angle) * 0.98 - 2 * t * (isFull ? 0.22 : 0.06),
      isFull ? 0.38 * t : 0,
    ).normalize();
    const refUp = new THREE.Vector3(0, 0, 1);
    const uVec = new THREE.Vector3().crossVectors(dir, refUp).normalize();
    const vVec = new THREE.Vector3().crossVectors(uVec, dir).normalize();

    for (let ir = 0; ir <= segR; ir++) {
      const a = (ir / segR) * Math.PI * 2;
      const crease = Math.sin(a * 5 + t * 4) * 0.008 * t;
      const px = cx + (uVec.x * Math.cos(a) * (rX + crease) + vVec.x * Math.sin(a) * (rZ + crease));
      const py = cy + (uVec.y * Math.cos(a) * (rX + crease) + vVec.y * Math.sin(a) * (rZ + crease));
      const pz = cz + (uVec.z * Math.cos(a) * (rX + crease) + vVec.z * Math.sin(a) * (rZ + crease));
      positions.push(px, py, pz);
      uvs.push(ir / segR, t);
    }
  }

  for (let il = 0; il < segL; il++) {
    for (let ir = 0; ir < segR; ir++) {
      const a = il * (segR + 1) + ir;
      const b = a + 1;
      const c = a + (segR + 1);
      const d = c + 1;
      if (side === 1) {
        indices.push(a, c, d);
        indices.push(a, d, b);
      } else {
        indices.push(a, d, c);
        indices.push(a, b, d);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function getSleeveTipFrame(side: -1 | 1, isFull: boolean) {
  const length = isFull ? 1.98 : 0.86;
  const angle = isFull ? 1.24 : 0.96;
  const cx = side * (0.85 + Math.sin(angle) * length * 0.88);
  const cy = 0.72 - Math.cos(angle) * length * 0.98 - (isFull ? 0.25 : 0.08);
  const cz = isFull ? 0.22 - 0.02 : -0.02;
  const dir = new THREE.Vector3(
    side * Math.sin(angle) * 0.88,
    -Math.cos(angle) * 0.98 - 2 * (isFull ? 0.22 : 0.06),
    isFull ? 0.38 : 0,
  ).normalize();
  return { center: new THREE.Vector3(cx, cy, cz), dir, radius: isFull ? 0.205 : 0.302 };
}

function createCollarBand(
  innerR: number,
  outerR: number,
  bandHeight: number,
  openFrontRad: number,
  tiltOut: number,
): THREE.BufferGeometry {
  const seg = 52;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const start = openFrontRad;
  const end = Math.PI * 2 - openFrontRad;

  for (let i = 0; i <= seg; i++) {
    const u = i / seg;
    const theta = THREE.MathUtils.lerp(start, end, u); // 0 = front (+Z)
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const frontDrop = Math.max(0, cosT) * 0.14;

    const topR = innerR;
    const botR = outerR + tiltOut;

    positions.push(sinT * topR, bandHeight - frontDrop, cosT * (topR * 0.84));
    uvs.push(u, 1);

    positions.push(sinT * botR, -frontDrop * 1.15, cosT * (botR * 0.84));
    uvs.push(u, 0);
  }

  for (let i = 0; i < seg; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, d);
    indices.push(a, d, c);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createChestPatchGeometry(): THREE.BufferGeometry {
  // Curved rectangular patch sitting cleanly on the wearer's left chest (+X, +Z)
  const segX = 12;
  const segY = 12;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const uCenter = 0.068; // wearer's left chest angle (+X side)
  const uSpan = 0.06;
  const vCenter = 0.7;
  const vSpan = 0.125;

  for (let iy = 0; iy <= segY; iy++) {
    const tv = iy / segY;
    const v = vCenter + (tv - 0.5) * vSpan;
    const y = -1.42 + v * 2.65;
    const rx = THREE.MathUtils.lerp(0.87, 1.01, Math.min(1, Math.max(0, (v - 0.35) / 0.43)));
    const rz = THREE.MathUtils.lerp(0.39, 0.49, Math.min(1, Math.max(0, (v - 0.35) / 0.43)));

    for (let ix = 0; ix <= segX; ix++) {
      const tu = ix / segX;
      const u = uCenter + (tu - 0.5) * uSpan;
      const angle = u * Math.PI * 2;
      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);
      const frontBulge = 1 + 0.08 * Math.sin(v * Math.PI) * cosA;
      const x = sinA * rx * 1.015;
      const z = cosA * rz * frontBulge * 1.015 + 0.018;
      positions.push(x, y, z);
      uvs.push(tu, 1 - tv);
    }
  }

  for (let iy = 0; iy < segY; iy++) {
    for (let ir = 0; ir < segX; ir++) {
      const a = iy * (segX + 1) + ir;
      const b = a + 1;
      const c = a + (segX + 1);
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function TShirt3DViewer({ config }: TShirt3DViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const shirtGroupRef = useRef<THREE.Group | null>(null);
  const targetCamPosRef = useRef<THREE.Vector3 | null>(null);
  const bumpTexRef = useRef<THREE.CanvasTexture | null>(null);
  const logoTexRef = useRef<THREE.CanvasTexture | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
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
    camera.position.set(0, 0.35, 6.2);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.8;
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
    const hemi = new THREE.HemisphereLight(0xffffff, 0xcad6e6, 1.35);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfffaf2, 1.9);
    key.position.set(4.5, 5.5, 6);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xdceaff, 0.9);
    fill.position.set(-5, 2.5, 4);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xffece0, 0.75);
    rim.position.set(0, 4, -5.5);
    scene.add(rim);

    // Subtle soft radial shadow under floating shirt
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sctx = shadowCanvas.getContext('2d')!;
    const grad = sctx.createRadialGradient(128, 128, 10, 128, 128, 120);
    grad.addColorStop(0, 'rgba(11, 31, 58, 0.26)');
    grad.addColorStop(0.55, 'rgba(11, 31, 58, 0.10)');
    grad.addColorStop(1, 'rgba(11, 31, 58, 0)');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 1.3),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.78;
    scene.add(shadowPlane);

    const bumpTex = createFabricBumpTexture();
    bumpTexRef.current = bumpTex;

    const shirtGroup = new THREE.Group();
    scene.add(shirtGroup);
    shirtGroupRef.current = shirtGroup;

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      // Subtle floating hover breath
      shirtGroup.position.y = Math.sin(t * 1.4) * 0.045;

      if (targetCamPosRef.current) {
        camera.position.lerp(targetCamPosRef.current, 0.09);
        if (camera.position.distanceTo(targetCamPosRef.current) < 0.04) {
          targetCamPosRef.current = null;
        }
      }
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      bumpTex.dispose();
      shadowTex.dispose();
      if (logoTexRef.current) logoTexRef.current.dispose();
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
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Rebuild 3D garment cleanly whenever customization config updates
  useEffect(() => {
    const group = shirtGroupRef.current;
    const bumpTex = bumpTexRef.current;
    if (!group || !bumpTex) return;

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

    const makeFabricMat = (hex: string, side: THREE.Side = THREE.FrontSide) =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(hex),
        roughness: 0.84,
        metalness: 0.02,
        sheen: 0.38,
        sheenRoughness: 0.72,
        sheenColor: new THREE.Color(hex).lerp(new THREE.Color('#ffffff'), 0.35),
        bumpMap: bumpTex,
        bumpScale: 0.012,
        side,
      });

    const bodyMat = makeFabricMat(config.bodyColor, THREE.DoubleSide);
    const sleeveMat = makeFabricMat(config.sleevesColor, THREE.DoubleSide);
    const collarMat = makeFabricMat(config.collarColor, THREE.DoubleSide);
    const cuffMat = makeFabricMat(config.cuffsColor, THREE.DoubleSide);
    const innerMat = makeFabricMat(config.innerColor, THREE.DoubleSide);

    // 1. Torso
    const torsoGeo = createTorsoGeometry(config.fitStyle);
    const torso = new THREE.Mesh(torsoGeo, bodyMat);
    group.add(torso);

    // Crisp bottom hem ring
    const hemGeo = new THREE.TorusGeometry(0.915, 0.022, 10, 56);
    const hem = new THREE.Mesh(hemGeo, bodyMat);
    hem.rotation.x = Math.PI / 2;
    hem.scale.set(1.01, 0.455, 1);
    hem.position.y = -1.41;
    group.add(hem);

    // 2. Inner back-neck lining (gives realistic interior neck depth & color accent)
    const innerNeckGeo = new THREE.CylinderGeometry(0.395, 0.42, 0.34, 40, 1, true);
    const innerNeck = new THREE.Mesh(innerNeckGeo, innerMat);
    innerNeck.scale.set(1, 1, 0.82);
    innerNeck.position.set(0, 1.07, -0.02);
    group.add(innerNeck);

    // 3. Sleeves (Half or Full) + Contrast Cuff Bands
    const isFullSleeve = config.sleeveStyle === 'full' || config.sleeveStyle === 'full-rib';
    const showCuff =
      config.sleeveStyle === 'half-tipping' ||
      config.sleeveStyle === 'full-rib' ||
      config.sleeveStyle === 'raglan';

    ([-1, 1] as const).forEach((side) => {
      const sleeveGeo = createSleeveGeometry(side, isFullSleeve);
      const sleeve = new THREE.Mesh(sleeveGeo, sleeveMat);
      group.add(sleeve);

      // Shoulder seam smooth cap for seamless transition into torso
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 18), sleeveMat);
      cap.scale.set(config.sleeveStyle === 'raglan' ? 1.18 : 0.94, 0.88, 0.96);
      cap.position.set(side * 0.84, 0.74, -0.01);
      group.add(cap);

      if (showCuff) {
        const tip = getSleeveTipFrame(side, isFullSleeve);
        const cuffGeo = new THREE.CylinderGeometry(
          tip.radius * 1.03,
          tip.radius * 1.01,
          isFullSleeve ? 0.16 : 0.125,
          32,
          1,
          true,
        );
        const cuff = new THREE.Mesh(cuffGeo, cuffMat);
        cuff.position.copy(tip.center);
        cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tip.dir);
        group.add(cuff);
      }
    });

    // 4. Collar Styles
    if (config.collarStyle === 'polo' || config.collarStyle === 'zip-polo') {
      // Standing collar base
      const stand = new THREE.Mesh(createCollarBand(0.4, 0.425, 0.18, 0.22, 0.01), collarMat);
      stand.position.set(0, 1.14, 0);
      group.add(stand);

      // Folded outer polo collar flap
      const flap = new THREE.Mesh(createCollarBand(0.42, 0.565, 0.14, 0.26, 0.055), collarMat);
      flap.position.set(0, 1.19, 0);
      group.add(flap);

      // Crisp contrast tipping stripe along polo collar edge
      const tipStripe = new THREE.Mesh(
        createCollarBand(0.555, 0.59, 0.028, 0.27, 0.06),
        cuffMat,
      );
      tipStripe.position.set(0, 1.18, 0);
      group.add(tipStripe);
    } else if (config.collarStyle === 'mandarin') {
      const band = new THREE.Mesh(createCollarBand(0.4, 0.415, 0.22, 0.18, 0.005), collarMat);
      band.position.set(0, 1.12, 0);
      group.add(band);
      const topTrim = new THREE.Mesh(createCollarBand(0.4, 0.418, 0.03, 0.18, 0.005), cuffMat);
      topTrim.position.set(0, 1.32, 0);
      group.add(topTrim);
    } else if (config.collarStyle === 'crew') {
      const crewGeo = new THREE.TorusGeometry(0.405, 0.052, 16, 48);
      const crew = new THREE.Mesh(crewGeo, collarMat);
      crew.rotation.x = Math.PI / 2 + 0.18;
      crew.scale.set(1, 0.84, 1);
      crew.position.set(0, 1.14, 0.01);
      group.add(crew);
    } else if (config.collarStyle === 'vneck') {
      const vBack = new THREE.Mesh(createCollarBand(0.405, 0.44, 0.075, 0.55, 0.01), collarMat);
      vBack.position.set(0, 1.13, 0);
      group.add(vBack);
      const leftV = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.36, 0.045), collarMat);
      leftV.position.set(-0.11, 0.9, 0.38);
      leftV.rotation.z = -0.52;
      leftV.rotation.x = -0.18;
      group.add(leftV);
      const rightV = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.36, 0.045), collarMat);
      rightV.position.set(0.11, 0.9, 0.38);
      rightV.rotation.z = 0.52;
      rightV.rotation.x = -0.18;
      group.add(rightV);
    }

    // 5. Front Placket & Buttons / Zipper
    if (
      config.collarStyle === 'polo' ||
      config.collarStyle === 'mandarin' ||
      config.collarStyle === 'zip-polo'
    ) {
      const placketGeo = new THREE.BoxGeometry(0.155, 0.58, 0.045);
      const placket = new THREE.Mesh(
        placketGeo,
        config.buttonStyle === 'concealed' ? collarMat : bodyMat,
      );
      placket.position.set(0, 0.78, 0.445);
      placket.rotation.x = -0.14;
      group.add(placket);

      if (config.collarStyle === 'zip-polo') {
        const zipTrack = new THREE.Mesh(
          new THREE.BoxGeometry(0.022, 0.52, 0.022),
          new THREE.MeshStandardMaterial({ color: '#CBD5E1', metalness: 0.85, roughness: 0.25 }),
        );
        zipTrack.position.set(0, 0.79, 0.472);
        zipTrack.rotation.x = -0.14;
        group.add(zipTrack);

        const pullTab = new THREE.Mesh(
          new THREE.BoxGeometry(0.045, 0.095, 0.024),
          new THREE.MeshStandardMaterial({ color: '#94A3B8', metalness: 0.9, roughness: 0.2 }),
        );
        pullTab.position.set(0, 0.96, 0.456);
        group.add(pullTab);
      } else {
        const btnCount =
          config.buttonStyle === '3-button'
            ? 3
            : config.buttonStyle === 'concealed'
              ? 0
              : 2;
        const btnColor =
          config.buttonStyle === 'contrast'
            ? '#F26522'
            : config.buttonStyle === '3-button'
              ? '#1E293B'
              : '#0B1F3A';
        const btnMat = new THREE.MeshStandardMaterial({
          color: btnColor,
          roughness: 0.28,
          metalness: 0.15,
        });
        for (let i = 0; i < btnCount; i++) {
          const btnGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.018, 20);
          const btn = new THREE.Mesh(btnGeo, btnMat);
          const by = 0.94 - i * (btnCount === 3 ? 0.165 : 0.22);
          btn.position.set(0, by, 0.454 + i * 0.016);
          btn.rotation.x = Math.PI / 2 - 0.14;
          group.add(btn);
        }
      }
    }

    // 6. Live Chest Logo Patch (supports text or uploaded PNG/SVG!)
    if (logoTexRef.current) {
      logoTexRef.current.dispose();
    }
    const logoTex = createChestLogoTexture(
      config.logoText,
      config.logoImageUrl,
      config.bodyColor,
      config.logoMethod,
    );
    logoTexRef.current = logoTex;

    const patchGeo = createChestPatchGeometry();
    const patchMat = new THREE.MeshBasicMaterial({
      map: logoTex,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const logoMesh = new THREE.Mesh(patchGeo, patchMat);
    group.add(logoMesh);
  }, [config]);

  const setView = (view: CameraView) => {
    setActiveView(view);
    setAutoRotate(false);
    if (view === 'front') targetCamPosRef.current = new THREE.Vector3(0, 0.35, 6.2);
    if (view === 'back') targetCamPosRef.current = new THREE.Vector3(0, 0.35, -6.2);
    if (view === 'side') targetCamPosRef.current = new THREE.Vector3(5.9, 0.35, 1.4);
  };

  return (
    <div className="relative flex h-full w-full flex-col">
      {/* Interactive WebGL 3D Stage filling full available studio height */}
      <div
        ref={containerRef}
        className="relative min-h-[320px] w-full flex-1 cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D customizable T-shirt preview"
      />

      {/* Floating Compact Camera Controls at bottom of canvas */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center gap-1.5 pb-3 pt-1">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#0B1F3A]/10 bg-white/80 p-1 shadow-[0_6px_24px_rgba(11,31,58,0.08)] backdrop-blur-md">
          {(['front', 'side', 'back'] as CameraView[]).map((v) => (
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

          <span className="mx-0.5 h-4 w-px bg-[#0B1F3A]/12" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setAutoRotate((p) => !p)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] transition-colors hover:bg-[#F1F5FA]"
          >
            {autoRotate ? <Pause className="h-3 w-3 text-[#F26522]" /> : <Play className="h-3 w-3 text-[#F26522]" />}
            {autoRotate ? 'Spin' : 'Paused'}
          </button>

          <button
            type="button"
            onClick={() => {
              setView('front');
              setAutoRotate(true);
            }}
            aria-label="Reset camera view"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#0B1F3A] transition-colors hover:bg-[#F1F5FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="text-[10px] font-medium tracking-wide text-[#4B5C70]/75">
          Drag 360° · Scroll to zoom
        </p>
      </div>
    </div>
  );
}
