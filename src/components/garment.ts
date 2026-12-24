import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { PrintSide } from './ArtworkEditor';
import * as THREE from 'three';
import type { TShirtConfig } from '../data/customization';

const { sin, cos, sqrt, PI, exp, abs } = Math;
const { lerp, smoothstep } = THREE.MathUtils;
const bell = (x: number) => exp(-x * x);
type Surface = (u: number, v: number) => THREE.Vector3;

// Sample adjacent panels at identical intervals along their sewn edges.
function panel(cols: number, rows: number, point: Surface, width: number, height: number, flip = false) {
  const xyz: number[] = [], uv: number[] = [], indices: number[] = [];
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const u = i / cols, v = j / rows;
      xyz.push(...point(u, v).toArray());
      uv.push(u * width, v * height);
      if (!i || !j) continue;
      const d = j * (cols + 1) + i, a = d - cols - 2;
      indices.push(a, a + 1, d, a, d, d - 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(flip ? indices.reverse() : indices);
  geometry.computeVertexNormals();
  return geometry;
}

// A repeating yarn relief and a much lower contrast fibre colour variation.
export function knitMaps(id: string) {
  const pique = id === 'pique-220', sport = id === 'dryfit-160';
  const repeat = pique ? 9 : sport ? 17 : id === 'interlock-200' ? 14 : 11;
  const size = 128;
  const relief = new Uint8Array(size * size * 4);
  const tint = new Uint8Array(relief.length);
  for (let i = 0; i < size * size; i++) {
    const x = (i % size) * PI / 8, y = Math.floor(i / size) * PI / 8;
    const stitch = cos(x + 1.5 * cos(y)) + 0.45 * cos(2 * y);
    const weave = pique ? cos(x) * cos(y) + 0.4 * stitch
      : sport ? cos(x + y) * cos(2 * y) : stitch;
    const noise = sin(i * 78.233) * 43758.5453;
    const h = weave + (noise - Math.floor(noise) - 0.5) * 0.8;
    const shade = 239 + h * 8;
    tint.set([shade, shade, shade, 255], i * 4);
    relief[i * 4] = 128 + 60 * h;
    relief[i * 4 + 3] = 255;
  }
  const texture = (pixels: Uint8Array) => {
    const map = new THREE.DataTexture(pixels, size, size);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(repeat, repeat);
    map.generateMipmaps = true;
    map.minFilter = THREE.LinearMipmapLinearFilter;
    map.magFilter = THREE.LinearFilter;
    map.anisotropy = 4;
    map.needsUpdate = true;
    return map;
  };
  return { map: texture(tint), bumpMap: texture(relief) };
}

export function tailor(group: THREE.Group, config: TShirtConfig, maps: ReturnType<typeof knitMaps>) {
  const { collarStyle, sleeveStyle, fitStyle, fabricId } = config;
  const sport = fabricId === 'dryfit-160', heavy = fabricId === 'pc-240';
  const smooth = sport || fabricId === 'interlock-200';
  const fabric = (color: string) => new THREE.MeshPhysicalMaterial({
    color, ...maps, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide,
    bumpScale: smooth ? 0.0014 : fabricId === 'pique-220' ? 0.004 : 0.0026,
    roughness: sport ? 0.54 : smooth ? 0.66 : heavy ? 0.88 : 0.8,
    sheen: smooth ? 0.32 : 0.21, sheenRoughness: 0.72,
    sheenColor: new THREE.Color(color).lerp(new THREE.Color('white'), 0.24),
  });
  group.scale.x = .79;
  const body = fabric(config.bodyColor), sleeve = fabric(config.sleevesColor);
  const collar = fabric(config.collarColor), cuff = fabric(config.cuffsColor);
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material) => {
    // Light reaching the inside of the garment is attenuated by the cloth.
    if (material instanceof THREE.MeshPhysicalMaterial) {
      material.onBeforeCompile = shader => {
        shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>',
          'if (!gl_FrontFacing) outgoingLight *= 0.065;\n#include <opaque_fragment>');
      };
    }
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };
  const long = sleeveStyle.startsWith('full');
  const tipped = sleeveStyle !== 'half' && sleeveStyle !== 'full';
  const raglan = sleeveStyle === 'raglan';
  const polo = collarStyle.endsWith('polo');
  const stand = polo || collarStyle === 'mandarin';
  const chest = { slim: .89, regular: .94, relaxed: 1, athletic: .99 }[fitStyle];
  const waist = { slim: .76, regular: .92, relaxed: .98, athletic: .8 }[fitStyle];
  const drape = heavy ? .68 : sport ? 1.18 : 1;
  const tank = sleeveStyle === 'tank';
  const open = tank || sleeveStyle === 'sleeveless';
  const pit = tank ? .5625 : .625;
  const neck = collarStyle === 'crew' ? .5 : .4375;
  const surface = (face: number, s: number, v: number) => {
    const a = abs(s), arm = smoothstep(v, pit, 1);
    const edge = smoothstep(a, .53, 1);
    const top = smoothstep(v, .60, 1);
    const arc = sqrt(Math.max(0, 1 - (s / neck) ** 2));
    const dip = face < 0 ? .038 * arc : collarStyle === 'vneck'
      ? .51 * Math.max(0, 1 - a / neck) : (stand ? .25 : tank ? .445 : .25) * arc;
    const width = waist + .055 * (1 - smoothstep(v, 0, .36))
      + (chest - waist) * smoothstep(v, .34, pit);
    const shoulder = tank ? .64 : open ? .86 : raglan ? .48 : chest + .085;
    const x = lerp(width * s, s * .96 + Math.sign(s) * Math.max(0, a - neck) / (1 - neck) * (shoulder - .96), arm);
    const ridge = 1.32 - .236 * s * s;
    const y = -1.42 + 2.74 * v - top * (dip + 1.32 - ridge)
      - .008 * (1 - a * a) * (1 - smoothstep(v, 0, .15));
    const underarm = Math.max(0, (v - pit) / (1 - pit));
    const opening = .295 * sin(PI * underarm) ** .69;
    const depth = (.36 + .105 * smoothstep(v, .34, .72)) * sqrt(1 - s ** 4);
    // Round the shoulders about a shared ridge, independent of the neck cut.
    const drop = Math.max(0, ridge - y);
    const round = sqrt(1 - exp(-drop * (face > 0 ? 2.6 : 13)));
    const base = Math.hypot(depth * round, opening * edge);
    // Gravity folds, diagonal tension at the armholes and a turned hem.
    const phase = s * 12 + 1.3 * sin(4 * v + s * 3) + face;
    const folds = (.018 * sin(phase) + .005 * sin(phase * 2.12 + v * 4)
      + .015 * cos(9 * s - 3 * v)) * (.57 + .43 * edge) * (1 - smoothstep(v, .32, .82));
    const stress = v - .65 + .39 * (1 - a) + .018 * s;
    const creases = (.028 * bell(stress * 30) - .021 * bell((stress + .043) * 34)
      + .013 * sin(52 * stress) * bell(stress * 8)) * edge;
    const hem = .002 * bell((v - .012) * 85);
    const z = base + (drape * (folds + creases) + hem) * Math.min(1, base * 5);
    return new THREE.Vector3(x, y, face * z);
  };

  const seam = (path: (u: number) => THREE.Vector3, material: THREE.Material, radius = .002) => {
    const points = Array.from({ length: 97 }, (_, i) => path(i / 96));
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 96, radius, 5), material);
  };
  const surfaces: Partial<Record<PrintSide, THREE.BufferGeometry>> = {};
  const armPanels: Partial<Record<PrintSide, THREE.BufferGeometry[]>> = {};
  for (const face of [1, -1]) {
    add(panel(128, 128, (u, v) => surface(face, 2 * u - 1, v), 2, 2.74, face < 0), body);
    for (const v of [.023, .03]) seam(u => surface(face, 2 * u - 1, v), body);
    for (const side of [1, -1]) {
      const join = (u: number) => surface(face, side, pit + (1 - pit) * u);
      seam(join, open ? cuff : sleeve, open ? .016 : .004);
      if (open) continue;
      const arm: Surface = (u, t) => {
        const start = join(u);
        const h = 2 * u - 1, round = sqrt(1 - h * h);
        const r = long ? .195 : .265;
        const end = new THREE.Vector3(
          side * (chest + (long ? .51 : .31) + h * r * (long ? .96 : .98)),
          (long ? -1.23 : .19) + h * r * (long ? .28 : .14),
          face * round * r + (long ? .145 : .015),
        );
        const p = start.lerp(end, t);
        const bend = sin(PI * t);
        const fold = .014 * sin(13 * u + t * 5 + side) + .007 * sin(22 * u + 9 * t)
          + (long ? .025 * sin(32 * t + u * 5) * bell((t - .63) * 5) : 0);
        p.x += side * bend * ((raglan ? .28 : .04) + .04 * h);
        p.y += bend * (.045 + .065 * h + (raglan ? .14 : 0));
        p.z += face * round * bend * (fold * drape + .036);
        return p;
      };
      const split = tipped ? (long ? .92 : .84) : 1;
      const reverse = face * side > 0;
      if (!tipped) for (const t of [.91, .93]) seam(u => arm(u, t), cuff);
      const fabricPanel = panel(48, long ? 72 : 36, (u, v) => arm(u, v * split), 1, long ? 1.8 : .72, reverse);
      add(fabricPanel, sleeve);
      for (const shoulder of [true, false]) {
        const zone = side > 0 ? (shoulder ? 'leftShoulder' : 'leftSleeve')
          : (shoulder ? 'rightShoulder' : 'rightSleeve');
        const patch = fabricPanel.clone();
        const {position, uv} = patch.attributes;
        for (let i=0; i<position.count; i++) {
          const u = uv.getX(i), t = split * uv.getY(i) / (long ? 1.8 : .72);
          const along = t * (long ? 2.2 : 1);
          const across = Math.acos(2*u-1);
          uv.setXY(i, .5 - side*face*across/1.08, 1 - (along - (shoulder ? .025 : .395)) / (shoulder ? .36 : .43));
          position.setX(i, position.getX(i) + side*.004);
        }
        (armPanels[zone] ??= []).push(patch);
      }
      if (tipped) add(panel(48, 8, (u, v) => arm(u, lerp(split, 1, v)), 1, .14, reverse), cuff);
    }

    const band: Surface = (u, v) => {
      const p = surface(face, (2 * u - 1) * neck, 1);
      const scale = stand ? 1 - .06 * v : 1 - .16 * v;
      return new THREE.Vector3(p.x * scale, p.y + v * (stand ? .155 : .034 + .035 * sin(PI * u)), p.z * scale);
    };
    add(panel(128 * neck, 8, band, 1, .14, face < 0), collar);
    if (!stand) {
      seam(u => band(u, .08), collar, .003);
      seam(u => band(u, 1), collar, .004);
    }
    if (face < 0) {
      const lining = fabric(config.innerColor);
      lining.color.multiplyScalar(.14);
      add(panel(128 * neck, 8, (u, v) => {
        const p = surface(face, (2 * u - 1) * neck, 1 - .055 * (1 - v));
        p.z += .007;
        return p;
      }, 1, .15), lining);
    }
    if (polo) {
      // Fold the stand over the shoulder and taper to two collar points.
      for (const side of [1, -1]) {
        const flap: Surface = (u, v) => {
          const angle = lerp(face > 0 ? .17 : 0, PI / 2, u);
          const tip = face > 0 ? (1 - u) ** 3 : 0;
          const radius = .345 + .165 * v + .022 * sin(PI * v);
          return new THREE.Vector3(
            side * (radius * sin(angle) + .17 * tip * v),
            1.48 - (face > 0 ? .25 : .06) * cos(angle) - v * (.205 + .18 * tip),
            face * (.305 + .136 * v + .03 * sin(PI * v)) * cos(angle),
          );
        };
        add(panel(32, 14, (u, v) => flap(u, .92 * v), .65, .25, side * face > 0), collar);
        add(panel(32, 2, (u, v) => flap(u, .92 + .08 * v), .65, .02, side * face > 0), cuff);
      }
    }
  }

  const front = (s: number, v: number, offset: number) => {
    const p = surface(1, s, v);
    p.z += offset;
    return p;
  };
  if (collarStyle === 'hood') {
    const hood: Surface = (u, v) => {
      const angle = (u - .5) * 1.94 * PI;
      const fullness = sin(PI * v);
      const radius = .445 + .14 * fullness + .045 * v;
      return new THREE.Vector3(radius * sin(angle),
        1.12 + .16 * cos(angle) + v * (.21 + .065 * cos(angle)) + .022 * sin(5 * angle) * fullness,
        -.075 - (.36 + .075 * fullness) * cos(angle) - .09 * v);
    };
    add(panel(96, 28, hood, 2.5, .35, true), collar);
    seam(u => hood(u, 1), collar, .014);
    add(panel(6, 128, (u, v) => front((u - .5) * .027, v, .01), .03, 2.6),
      new THREE.MeshStandardMaterial({ color: '#86868a' }));
    for (const side of [-1, 1]) {
      seam(t => front(side * (.155 + .022 * sin(5 * t)), 1 - .25 * t, .047), collar, .011);
    }
  }
  if (stand) {
    const zip = collarStyle === 'zip-polo';
    const strip = (width: number, offset: number) => panel(12, 36,
      (u, v) => front((u - .5) * width, .698 + .302 * v, offset), width, .58);
    add(strip(.145, .012), config.buttonStyle === 'concealed' ? collar : body);
    if (zip) {
      const metal = new THREE.MeshStandardMaterial({ color: '#b0bac7', metalness: .42 });
      add(strip(.022, .022), metal);
      add(new THREE.BoxGeometry(.044, .09, .02), metal).position.copy(front(0, .946, .04));
    } else {
      const count = config.buttonStyle === 'concealed' ? 0 : config.buttonStyle === '3-button' ? 3 : 2;
      for (let i = 0; i < count; i++) {
        const v = .925 - i * (count === 3 ? .09 : .14);
        const button = add(new THREE.CylinderGeometry(.03, .03, .015, 24),
          new THREE.MeshStandardMaterial({ color: config.buttonStyle === 'contrast' ? '#F26522' : '#102039', roughness: .35 }));
        button.position.copy(front(0, v, .026));
        button.rotation.x = PI / 2 - .36;
      }
    }
  }
  // Copy the torso grid so artwork follows the same folds at every fit.
  const printSurface = (face: number) => {
    const geometry = panel(128, 128, (u, v) => {
      const p = surface(face, 2 * u - 1, v);
      p.z += face * .003;
      return p;
    }, 1, 1, face < 0);
    const { position, uv } = geometry.attributes;
    const top = face < 0 ? .88 : stand ? .48 : collarStyle === 'vneck' ? .69 : .74;
    for (let i = 0; i < position.count; i++) {
      uv.setXY(i, .5 + face * position.getX(i) * group.scale.x / 1.1,
        1 + (position.getY(i) - top) / 1.375);
    }
    return geometry;
  };
  for (const zone of Object.keys(armPanels) as PrintSide[]) {
    surfaces[zone] = mergeGeometries(armPanels[zone]!);
    armPanels[zone]!.forEach(g=>g.dispose());
  }
  return {...surfaces, front: printSurface(1), back: printSurface(-1)};
}
