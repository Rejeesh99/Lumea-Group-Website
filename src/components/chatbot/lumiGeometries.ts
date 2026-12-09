import * as THREE from 'three';

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Sculpted pearl-white helmet shell with a recessed panoramic visor cavity,
 * gently contoured cheeks, and smooth rear occiput (no antenna or protrusions).
 */
export function createHelmetShellGeometry(): THREE.BufferGeometry {
  const rx = 0.378;
  const ry = 0.338;
  const rz = 0.332;
  const geo = new THREE.SphereGeometry(1, 72, 56);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const nx = v.x;
    const ny = v.y;
    const nz = v.z;

    // Gentle cranial broadening at upper temples and sleek taper toward back/bottom
    const templeScale = 1 + 0.04 * smoothstep(-0.2, 0.35, ny) * (1 - Math.abs(nz) * 0.4);
    const backTaper = nz < 0 ? 1 - 0.04 * (-nz) * smoothstep(0.1, -0.7, ny) : 1;

    let x = nx * rx * templeScale * backTaper;
    let y = ny * ry;
    let z = nz * rz;

    // Slight flattening on the very top crown for a sleek industrial silhouette
    if (ny > 0.65) {
      y -= 0.012 * smoothstep(0.65, 1.0, ny);
    }

    // Recessed panoramic visor opening on the front face
    if (nz > 0.12) {
      const cy = ny + 0.015;
      const widthAtY = cy >= 0 ? 0.78 : 0.74 - 0.14 * smoothstep(0, -0.75, cy);
      const heightScale = cy >= 0 ? 0.71 : 0.63;
      const u = nx / widthAtY;
      const w = cy / heightScale;
      // Superellipse distance for rounded arch visor cutout
      const dist = Math.pow(Math.abs(u), 2.3) + Math.pow(Math.abs(w), 2.3);
      const cavity = 1 - smoothstep(0.62, 1.02, dist);
      if (cavity > 0) {
        z -= cavity * 0.088;
      }
      // Subtle forward brow & rim flare around the visor bezel
      const rim = Math.exp(-Math.pow((dist - 1.06) / 0.16, 2));
      z += rim * 0.011 * smoothstep(0.15, 0.55, nz);
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Curved glossy black panoramic visor dome that nestles cleanly inside the helmet recess.
 */
export function createVisorDomeGeometry(): THREE.BufferGeometry {
  const rings = 32;
  const segments = 64;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let rIdx = 0; rIdx <= rings; rIdx++) {
    const r = rIdx / rings;
    for (let sIdx = 0; sIdx <= segments; sIdx++) {
      const theta = (sIdx / segments) * Math.PI * 2;
      const c = Math.cos(theta);
      const s = Math.sin(theta);

      // Rounded-arch perimeter matching the helmet's front opening
      const superNorm = Math.pow(Math.pow(Math.abs(c), 2.3) + Math.pow(Math.abs(s), 2.3), -1 / 2.3);
      const bx = c * superNorm;
      const by = s * superNorm;

      const rx = by >= 0 ? 0.278 : 0.278 * (1 - 0.14 * smoothstep(0, -1, by));
      const ry = by >= 0 ? 0.228 : 0.198;

      const x = r * bx * rx;
      const y = r * by * ry - 0.008;
      // Convex dome curvature wrapping smoothly onto the 3D helmet contour at the perimeter
      const ellip = Math.sqrt(Math.max(0.06, 1 - (x / 0.365) ** 2 - (y / 0.325) ** 2));
      const z = 0.324 * ellip + 0.02 * (1 - r * r);

      positions.push(x, y, z);
      uvs.push(0.5 + x * 1.5, 0.5 + y * 1.5);
    }
  }

  for (let rIdx = 0; rIdx < rings; rIdx++) {
    for (let sIdx = 0; sIdx < segments; sIdx++) {
      const a = rIdx * (segments + 1) + sIdx;
      const b = a + segments + 1;
      const c = a + 1;
      const d = b + 1;
      indices.push(a, c, b, c, d, b);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Perimeter bezel trim ring around the panoramic visor.
 */
export function createVisorBezelGeometry(): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  const count = 64;
  for (let i = 0; i < count; i++) {
    const theta = (i / count) * Math.PI * 2;
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    const superNorm = Math.pow(Math.pow(Math.abs(c), 2.3) + Math.pow(Math.abs(s), 2.3), -1 / 2.3);
    const bx = c * superNorm;
    const by = s * superNorm;
    const rx = by >= 0 ? 0.281 : 0.281 * (1 - 0.14 * smoothstep(0, -1, by));
    const ry = by >= 0 ? 0.231 : 0.201;
    const x = bx * rx;
    const y = by * ry - 0.008;
    const ellip = Math.sqrt(Math.max(0.06, 1 - (x / 0.365) ** 2 - (y / 0.325) ** 2));
    const z = 0.325 * ellip;
    pts.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true);
  return new THREE.TubeGeometry(curve, 96, 0.0085, 10, true);
}

/**
 * Forehead crown panel seam lines matching the sculpted helmet panels in the reference.
 */
export function createHelmetCrownSeamGeometry(): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  const steps = 40;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 (left brow) -> 1 (right brow)
    const angle = THREE.MathUtils.lerp(-0.98, 0.98, t);
    const x = Math.sin(angle) * 0.215;
    const arch = Math.cos(angle * 1.45);
    const y = 0.228 + 0.098 * Math.max(0, arch);
    const z = 0.225 - 0.145 * Math.max(0, arch);
    // Project smoothly onto helmet shell radius
    const nx = x / 0.378;
    const ny = y / 0.338;
    const nz = z / 0.332;
    const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    pts.push(
      new THREE.Vector3(
        (nx / len) * 0.377,
        (ny / len) * 0.329,
        (nz / len) * 0.331
      )
    );
  }
  const curve = new THREE.CatmullRomCurve3(pts, false);
  return new THREE.TubeGeometry(curve, 64, 0.0032, 8, false);
}

/**
 * Curved chin lip connecting left and right cheek guards beneath the visor.
 */
export function createChinLipGeometry(): THREE.BufferGeometry {
  const pts = [
    new THREE.Vector3(-0.24, -0.21, 0.175),
    new THREE.Vector3(-0.13, -0.258, 0.235),
    new THREE.Vector3(0, -0.268, 0.252),
    new THREE.Vector3(0.13, -0.258, 0.235),
    new THREE.Vector3(0.24, -0.21, 0.175),
  ];
  const curve = new THREE.CatmullRomCurve3(pts, false);
  return new THREE.TubeGeometry(curve, 40, 0.036, 16, false);
}

/**
 * Plump rounded-oval 3D eye geometry curved gently along Z to sit flush on the visor.
 */
export function createEyeGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 32, 24);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    // Soft squircle plumpness
    const sx = Math.sign(x) * Math.pow(Math.abs(x), 0.92) * 0.056;
    const sy = Math.sign(y) * Math.pow(Math.abs(y), 0.92) * 0.075;
    const sz = z * 0.016;
    pos.setXYZ(i, sx, sy, sz);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Curved cyan smiling mouth arc with rounded tube thickness.
 */
export function createSmileMouthGeometry(): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  const segs = 24;
  for (let i = 0; i <= segs; i++) {
    const t = (i / segs) * 2 - 1; // -1..1
    const x = t * 0.054;
    const y = 0.014 * (t * t) - 0.012;
    const z = 0.012 * (1 - 0.7 * t * t);
    pts.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts, false);
  return new THREE.TubeGeometry(curve, 32, 0.0105, 12, false);
}

/**
 * Sculpted upper chest pearl-white armour shell with an athletic curved bottom arch
 * that reveals the dark segmented abdomen underneath.
 */
export function createChestArmourGeometry(): THREE.BufferGeometry {
  const rows = 28;
  const cols = 56;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r <= rows; r++) {
    const v = r / rows; // 0 = bottom edge, 1 = collar top
    for (let c = 0; c <= cols; c++) {
      const theta = (c / cols) * Math.PI * 2;
      const sinT = Math.sin(theta); // +1 = front (+Z), -1 = back (-Z)
      const cosT = Math.cos(theta); // +1 = right (+X), -1 = left (-X)

      // Width tapers nicely from broad shoulders/upper pecs down to ribcage
      const widthProfile =
        0.168 + 0.052 * smoothstep(0.0, 0.72, v) - 0.088 * smoothstep(0.84, 1.0, v);
      // Front-to-back chest depth
      const depthProfile =
        0.122 + 0.036 * smoothstep(0.0, 0.58, v) - 0.062 * smoothstep(0.82, 1.0, v);

      const x = cosT * widthProfile;
      let z = sinT * depthProfile;

      // Subtle proud sternum/pectoral contour on front
      if (sinT > 0) {
        z += 0.014 * sinT * smoothstep(0.1, 0.7, v) * (1 - smoothstep(0.8, 1.0, v));
      }

      // Arched lower cutout at the front & back center so dark abdomen ribs show cleanly
      const frontArch = 0.034 * Math.pow(Math.max(0, sinT), 2.0);
      const backArch = 0.022 * Math.pow(Math.max(0, -sinT), 2.0);
      const yBottom = -0.042 + frontArch + backArch;
      const yTop = 0.225 - 0.018 * Math.max(0, sinT);
      const y = THREE.MathUtils.lerp(yBottom, yTop, v);

      positions.push(x, y, z);
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = r * (cols + 1) + c;
      const b = a + cols + 1;
      const cIdx = a + 1;
      const d = b + 1;
      indices.push(a, b, cIdx, cIdx, b, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Single sculpted dark-graphite abdominal plate rib (narrow, athletic, curved front bevel).
 */
export function createAbdomenRibGeometry(rx: number, rz: number, height: number): THREE.BufferGeometry {
  const rows = 10;
  const cols = 48;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r <= rows; r++) {
    const v = r / rows; // 0..1
    // Rounded bevel profile
    const bevel = Math.sin(v * Math.PI);
    const bulge = 1 + 0.065 * Math.pow(bevel, 0.65);
    for (let c = 0; c <= cols; c++) {
      const theta = (c / cols) * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      const x = cosT * rx * bulge;
      const z = sinT * rz * bulge;
      // Slight gentle V-curve in the front like the reference abdominal plates
      const frontCurve = -0.008 * Math.pow(Math.max(0, sinT), 1.6);
      const y = (v - 0.5) * height + frontCurve;
      positions.push(x, y, z);
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = r * (cols + 1) + c;
      const b = a + cols + 1;
      const cIdx = a + 1;
      const d = b + 1;
      indices.push(a, b, cIdx, cIdx, b, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted pelvic / hip armour block with clean leg arch cutouts on left and right.
 */
export function createPelvisGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 48, 32);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i) * 0.162;
    let y = pos.getY(i) * 0.068;
    let z = pos.getZ(i) * 0.122;
    // Flatten top slightly to seat smoothly under the lowest abdomen plate
    if (y > 0.03) {
      y = 0.03 + (y - 0.03) * 0.45;
    }
    // Taper bottom center slightly into athletic brief silhouette
    if (y < 0) {
      const sideMask = smoothstep(0.03, 0.14, Math.abs(x));
      y += sideMask * 0.024;
    }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Tapered pearl-white limb segment (used for upper arms, forearms, thighs, shins).
 * Top at y = 0, extending downward to y = -length.
 */
export function createLimbShellGeometry(
  topR: number,
  midR: number,
  botR: number,
  length: number,
  zRatio = 0.96
): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [];
  const segs = 20;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs; // 0 = top, 1 = bottom
    let r: number;
    if (t < 0.08) {
      r = topR * Math.sin((t / 0.08) * (Math.PI / 2)) * 0.92 + topR * 0.08;
    } else if (t > 0.92) {
      r = botR * Math.sin(((1 - t) / 0.08) * (Math.PI / 2)) * 0.9 + botR * 0.1;
    } else if (t < 0.42) {
      const k = (t - 0.08) / 0.34;
      r = THREE.MathUtils.lerp(topR, midR, smoothstep(0, 1, k));
    } else {
      const k = (t - 0.42) / 0.5;
      r = THREE.MathUtils.lerp(midR, botR, smoothstep(0, 1, k));
    }
    pts.push(new THREE.Vector2(Math.max(0.002, r), -t * length));
  }
  const geo = new THREE.LatheGeometry(pts, 32);
  if (zRatio !== 1) {
    geo.scale(1, 1, zRatio);
    geo.computeVertexNormals();
  }
  return geo;
}

/**
 * Signature curved glowing cyan wrist cuff + outer forearm chevron accent.
 */
export function createForearmCyanStripGeometry(side: -1 | 1): THREE.BufferGeometry {
  const sx = side;
  const r = 0.0475;
  const wristY = -0.158;
  // Wraps around wrist cuff and curves upward into a sleek outer forearm chevron loop
  const pts = [
    new THREE.Vector3(-sx * 0.025, wristY - 0.004, 0.041),
    new THREE.Vector3(0, wristY - 0.006, 0.046),
    new THREE.Vector3(sx * 0.036, wristY - 0.002, 0.03),
    new THREE.Vector3(sx * 0.052, wristY + 0.036, 0.015),
    new THREE.Vector3(sx * 0.055, wristY + 0.068, -0.002),
    new THREE.Vector3(sx * 0.051, wristY + 0.042, -0.026),
    new THREE.Vector3(sx * 0.034, wristY + 0.004, -0.036),
    new THREE.Vector3(0, wristY - 0.002, -r),
    new THREE.Vector3(-sx * 0.036, wristY - 0.004, -0.028),
    new THREE.Vector3(-sx * 0.044, wristY - 0.004, 0.012),
    new THREE.Vector3(-sx * 0.025, wristY - 0.004, 0.041),
  ];
  const curve = new THREE.CatmullRomCurve3(pts, true);
  return new THREE.TubeGeometry(curve, 64, 0.0042, 8, true);
}

/**
 * Sculpted rounded knee guard shield plate.
 */
export function createKneeGuardGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 28, 20);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) * 0.052;
    const y = pos.getY(i) * 0.058;
    const z = pos.getZ(i) * 0.032;
    // Slightly narrower lower edge for shield look
    const narrow = y < 0 ? 1 + y * 2.2 : 1;
    pos.setXYZ(i, x * narrow, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sleek dark-graphite sole pad with flat bottom so both feet stand grounded.
 */
export function createFootSoleGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  // Footprint in X-Z (extruded along Y)
  shape.moveTo(0, -0.068);
  shape.bezierCurveTo(0.055, -0.068, 0.062, -0.02, 0.064, 0.03);
  shape.bezierCurveTo(0.068, 0.085, 0.054, 0.148, 0, 0.148);
  shape.bezierCurveTo(-0.054, 0.148, -0.068, 0.085, -0.064, 0.03);
  shape.bezierCurveTo(-0.062, -0.02, -0.055, -0.068, 0, -0.068);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.018,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.004,
    bevelSegments: 4,
    curveSegments: 24,
  });
  // Rotate so extrusion goes upward (+Y) and toe points toward +Z
  geo.rotateX(-Math.PI / 2);
  geo.rotateY(Math.PI);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Futuristic rounded pearl-white shoe upper shell sitting cleanly on top of the sole.
 */
export function createFootUpperGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 36, 28, 0, Math.PI * 2, 0, Math.PI * 0.54);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Asymmetric toe elongation (+Z) vs compact heel (-Z)
    const zScale = z >= 0 ? 0.142 : 0.066;
    const xWidth = 0.062 * (1 - 0.16 * smoothstep(0.35, 1.0, z));
    // Higher instep near ankle, sleek rounded slope toward toe
    const height = 0.086 * (1 - 0.36 * smoothstep(-0.1, 0.9, z));

    x *= xWidth;
    y *= height;
    z *= zScale;

    pos.setXYZ(i, x, y, z + 0.015);
  }
  geo.computeVertexNormals();
  return geo;
}
