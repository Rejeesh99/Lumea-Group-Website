'use client';

import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  createAbdomenRibGeometry,
  createChestArmourGeometry,
  createChinLipGeometry,
  createEyeGeometry,
  createFootSoleGeometry,
  createFootUpperGeometry,
  createForearmCyanStripGeometry,
  createHelmetCrownSeamGeometry,
  createHelmetShellGeometry,
  createKneeGuardGeometry,
  createLimbShellGeometry,
  createPelvisGeometry,
  createSmileMouthGeometry,
  createVisorBezelGeometry,
  createVisorDomeGeometry,
} from './lumiGeometries';

export type RobotMood = 'idle' | 'greeting' | 'listening' | 'thinking' | 'talking';

const PALETTE = {
  pearlWhite: '#dde5ec',
  pearlTrim: '#cfd9e2',
  titanium: '#6b7785',
  graphite: '#282f39',
  graphiteDark: '#191e26',
  visor: '#04070b',
  bezel: '#0e141c',
  cyan: '#3bf4f8',
  cyanEmissive: '#1fe3ea',
};

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const envScene = new RoomEnvironment();
    const renderTarget = pmrem.fromScene(envScene, 0.04);
    scene.environment = renderTarget.texture;
    scene.environmentIntensity = 0.62;

    return () => {
      scene.environment = null;
      renderTarget.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

function ResponsiveCameraRig({
  interactive,
  resetSignal,
}: {
  interactive?: boolean;
  resetSignal?: number;
}) {
  const { camera, gl, size } = useThree();
  const controlsRef = useRef<OrbitControls | null>(null);

  const targetZ = useMemo(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const baseZ = 3.62;
    // Zoom out smoothly on very narrow tall containers so arms/feet never clip
    return aspect < 0.72 ? baseZ * (0.72 / Math.max(aspect, 0.35)) : baseZ;
  }, [size.width, size.height]);

  useEffect(() => {
    if (!interactive) {
      camera.position.set(0, 0.0, targetZ);
      camera.lookAt(0, -0.01, 0);
      return;
    }

    const controls = new OrbitControls(camera, gl.domElement);
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2.4;
    controls.maxDistance = 6.0;
    controls.target.set(0, -0.01, 0);
    controls.update();
    controlsRef.current = controls;

    return () => {
      controls.dispose();
      controlsRef.current = null;
    };
  }, [interactive, camera, gl.domElement, targetZ]);

  useEffect(() => {
    if (!interactive) return;
    camera.position.set(0, 0.0, targetZ);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, -0.01, 0);
      controlsRef.current.update();
    }
  }, [resetSignal, interactive, camera, targetZ]);

  useFrame(() => {
    controlsRef.current?.update();
  });

  return null;
}

function ArticulatedHand({
  side,
  materials,
}: {
  side: -1 | 1;
  materials: {
    pearl: THREE.Material;
    graphite: THREE.Material;
  };
}) {
  const fingerSpecs = [
    { z: 0.024, len: 0.044, r: 0.0068, spread: 0.08 },
    { z: 0.008, len: 0.049, r: 0.007, spread: 0.02 },
    { z: -0.008, len: 0.045, r: 0.0067, spread: -0.03 },
    { z: -0.023, len: 0.037, r: 0.006, spread: -0.09 },
  ];

  return (
    <group name={side === -1 ? 'RightHand' : 'LeftHand'} position={[0, -0.038, 0.004]} rotation={[0, 0, -side * 0.1]}>
      {/* Dark graphite inner palm */}
      <mesh material={materials.graphite} scale={[0.021, 0.036, 0.035]}>
        <sphereGeometry args={[1, 20, 16]} />
      </mesh>
      {/* Pearl-white dorsal hand plate */}
      <mesh material={materials.pearl} position={[side * 0.012, 0.002, 0]} scale={[0.014, 0.033, 0.033]} castShadow>
        <sphereGeometry args={[1, 20, 16]} />
      </mesh>

      {/* Four main articulated fingers */}
      {fingerSpecs.map((f, idx) => (
        <group
          key={idx}
          name={`Finger_${idx + 1}`}
          position={[0, -0.031, f.z]}
          rotation={[f.spread, 0, -side * 0.24]}
        >
          <mesh material={materials.graphite}>
            <sphereGeometry args={[f.r * 1.05, 12, 10]} />
          </mesh>
          <mesh material={materials.pearl} position={[0, -f.len * 0.27, 0]}>
            <capsuleGeometry args={[f.r, f.len * 0.42, 4, 10]} />
          </mesh>
          <group position={[0, -f.len * 0.54, 0]} rotation={[0, 0, -side * 0.36]}>
            <mesh material={materials.graphite}>
              <sphereGeometry args={[f.r * 0.92, 10, 8]} />
            </mesh>
            <mesh material={materials.pearl} position={[0, -f.len * 0.23, 0]}>
              <capsuleGeometry args={[f.r * 0.86, f.len * 0.36, 4, 10]} />
            </mesh>
          </group>
        </group>
      ))}

      {/* Articulated opposable thumb */}
      <group
        name="Thumb"
        position={[-side * 0.008, -0.006, 0.032]}
        rotation={[0.42, side * 0.28, -side * 0.38]}
      >
        <mesh material={materials.graphite}>
          <sphereGeometry args={[0.008, 12, 10]} />
        </mesh>
        <mesh material={materials.pearl} position={[0, -0.015, 0]}>
          <capsuleGeometry args={[0.0074, 0.02, 4, 10]} />
        </mesh>
        <group position={[0, -0.028, 0]} rotation={[0.25, 0, -side * 0.28]}>
          <mesh material={materials.graphite}>
            <sphereGeometry args={[0.0068, 10, 8]} />
          </mesh>
          <mesh material={materials.pearl} position={[0, -0.013, 0]}>
            <capsuleGeometry args={[0.0065, 0.016, 4, 10]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function RobotModel({ mood }: { mood: RobotMood }) {
  const rootRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const eyesGroupRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);
  const mouthRef = useRef<THREE.Group>(null);

  const rightArmRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightForearmRef = useRef<THREE.Group>(null);
  const leftForearmRef = useRef<THREE.Group>(null);
  const rightHandRef = useRef<THREE.Group>(null);
  const leftHandRef = useRef<THREE.Group>(null);

  const reactorCoreMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const reactorRingMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const reactorHaloMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const pointer = useRef({ x: 0, y: 0 });
  const blink = useRef({ next: 2.4, start: -10, doublePending: false });
  const phase = useRef(0.6);

  // Build all sculpted geometries once
  const geometries = useMemo(
    () => ({
      helmet: createHelmetShellGeometry(),
      visor: createVisorDomeGeometry(),
      visorBezel: createVisorBezelGeometry(),
      crownSeam: createHelmetCrownSeamGeometry(),
      chinLip: createChinLipGeometry(),
      eye: createEyeGeometry(),
      mouth: createSmileMouthGeometry(),
      chestArmour: createChestArmourGeometry(),
      ribTop: createAbdomenRibGeometry(0.146, 0.112, 0.038),
      ribMid: createAbdomenRibGeometry(0.137, 0.105, 0.038),
      ribBot: createAbdomenRibGeometry(0.136, 0.104, 0.038),
      pelvis: createPelvisGeometry(),
      upperArm: createLimbShellGeometry(0.056, 0.06, 0.047, 0.185, 0.96),
      forearm: createLimbShellGeometry(0.047, 0.058, 0.044, 0.195, 0.96),
      forearmCyanRight: createForearmCyanStripGeometry(-1),
      forearmCyanLeft: createForearmCyanStripGeometry(1),
      thigh: createLimbShellGeometry(0.079, 0.074, 0.059, 0.255, 0.98),
      kneeGuard: createKneeGuardGeometry(),
      shin: createLimbShellGeometry(0.063, 0.067, 0.051, 0.25, 1.02),
      footSole: createFootSoleGeometry(),
      footUpper: createFootUpperGeometry(),
    }),
    []
  );

  // Build PBR materials once
  const materials = useMemo(() => {
    const pearl = new THREE.MeshPhysicalMaterial({
      color: PALETTE.pearlWhite,
      metalness: 0.34,
      roughness: 0.23,
      clearcoat: 0.48,
      clearcoatRoughness: 0.18,
    });
    const pearlTrim = new THREE.MeshPhysicalMaterial({
      color: PALETTE.pearlTrim,
      metalness: 0.42,
      roughness: 0.24,
      clearcoat: 0.35,
      clearcoatRoughness: 0.2,
    });
    const titanium = new THREE.MeshStandardMaterial({
      color: PALETTE.titanium,
      metalness: 0.84,
      roughness: 0.22,
    });
    const graphite = new THREE.MeshStandardMaterial({
      color: PALETTE.graphite,
      metalness: 0.72,
      roughness: 0.34,
    });
    const graphiteDark = new THREE.MeshStandardMaterial({
      color: PALETTE.graphiteDark,
      metalness: 0.68,
      roughness: 0.38,
    });
    const bezel = new THREE.MeshStandardMaterial({
      color: PALETTE.bezel,
      metalness: 0.62,
      roughness: 0.28,
    });
    const visor = new THREE.MeshPhysicalMaterial({
      color: PALETTE.visor,
      metalness: 0.08,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.035,
      reflectivity: 1.0,
      envMapIntensity: 1.45,
    });
    const cyanCore = new THREE.MeshBasicMaterial({
      color: PALETTE.cyan,
      toneMapped: false,
    });
    const cyanHalo = new THREE.MeshBasicMaterial({
      color: PALETTE.cyanEmissive,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      toneMapped: false,
    });
    const cyanStrip = new THREE.MeshStandardMaterial({
      color: PALETTE.cyan,
      emissive: PALETTE.cyanEmissive,
      emissiveIntensity: 2.1,
      roughness: 0.2,
      metalness: 0.1,
      toneMapped: false,
    });

    return {
      pearl,
      pearlTrim,
      titanium,
      graphite,
      graphiteDark,
      bezel,
      visor,
      cyanCore,
      cyanHalo,
      cyanStrip,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [geometries, materials]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.current.y = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    const damp = (curr: number, next: number, speed = 5) =>
      THREE.MathUtils.damp(curr, next, speed, delta);

    const px = THREE.MathUtils.clamp(pointer.current.x, -1, 1);
    const py = THREE.MathUtils.clamp(pointer.current.y, -1, 1);

    // 1. Gentle floating / idle motion
    if (rootRef.current) {
      const hover = Math.sin(t * 1.45 + phase.current) * 0.015;
      rootRef.current.position.y = damp(rootRef.current.position.y, hover, 4);
      rootRef.current.rotation.y = damp(rootRef.current.rotation.y, Math.sin(t * 0.45) * 0.025, 2.5);
    }

    // 2. Subtle chest breathing & listening lean
    if (torsoRef.current) {
      const breath = 1 + Math.sin(t * 1.85 + phase.current) * 0.007;
      torsoRef.current.scale.y = damp(torsoRef.current.scale.y, breath, 3);
      const leanX = mood === 'listening' ? 0.035 : mood === 'greeting' ? -0.02 : 0;
      torsoRef.current.rotation.x = damp(torsoRef.current.rotation.x, leanX, 4);
    }

    // 3. Natural head movement + cursor tracking
    if (headRef.current) {
      const moodTiltZ =
        mood === 'thinking'
          ? 0.13
          : mood === 'greeting'
          ? -0.07
          : mood === 'listening'
          ? -0.06
          : 0;
      const nod =
        mood === 'talking'
          ? Math.sin(t * 4.4) * 0.022
          : mood === 'listening'
          ? Math.sin(t * 2.1) * 0.018
          : 0;
      headRef.current.rotation.y = damp(
        headRef.current.rotation.y,
        px * 0.22 + Math.sin(t * 0.6) * 0.02,
        3.2
      );
      headRef.current.rotation.x = damp(headRef.current.rotation.x, py * 0.1 + nod, 3.2);
      headRef.current.rotation.z = damp(
        headRef.current.rotation.z,
        moodTiltZ + Math.sin(t * 0.75 + phase.current) * 0.014,
        2.8
      );
    }

    // 4. Eyes follow cursor inside visor + natural blinking
    if (eyesGroupRef.current && leftEyeRef.current && rightEyeRef.current) {
      const targetEx = px * 0.036;
      const targetEy = 0.02 - py * 0.022;
      eyesGroupRef.current.position.x = damp(eyesGroupRef.current.position.x, targetEx, 9);
      eyesGroupRef.current.position.y = damp(eyesGroupRef.current.position.y, targetEy, 9);

      if (t >= blink.current.next) {
        blink.current.start = t;
        if (!blink.current.doublePending && Math.random() < 0.22) {
          blink.current.doublePending = true;
          blink.current.next = t + 0.26;
        } else {
          blink.current.doublePending = false;
          blink.current.next = t + 2.8 + Math.random() * 3.0;
        }
      }
      const age = t - blink.current.start;
      const blinkDur = 0.16;
      const blinkScale =
        age >= 0 && age < blinkDur
          ? 0.07 + 0.93 * Math.abs((age / blinkDur) * 2 - 1)
          : 1;
      const moodEyeY =
        mood === 'greeting' ? 1.08 : mood === 'listening' ? 1.05 : mood === 'thinking' ? 0.88 : 1;

      const sy = damp(leftEyeRef.current.scale.y, blinkScale * moodEyeY, 22);
      leftEyeRef.current.scale.y = sy;
      rightEyeRef.current.scale.y = sy;
    }

    // 5. Mouth animation while speaking (keeps smiling curve intact)
    if (mouthRef.current) {
      const talking = mood === 'talking';
      const targetMy = talking
        ? 1.0 + Math.abs(Math.sin(t * 11.5)) * 0.85 + Math.abs(Math.sin(t * 6.3)) * 0.4
        : mood === 'greeting'
        ? 1.15
        : 1.0;
      const targetMx = talking ? 1.0 + Math.sin(t * 8.0) * 0.07 : mood === 'greeting' ? 1.08 : 1.0;
      mouthRef.current.scale.y = damp(mouthRef.current.scale.y, targetMy, 16);
      mouthRef.current.scale.x = damp(mouthRef.current.scale.x, targetMx, 12);
    }

    // 6. Subtle chest reactor pulsing
    const pulseSpeed = mood === 'talking' ? 4.2 : mood === 'greeting' ? 3.5 : 2.1;
    const pulse = (Math.sin(t * pulseSpeed) + 1) * 0.5;
    if (reactorCoreMatRef.current) {
      reactorCoreMatRef.current.emissiveIntensity = 1.65 + pulse * 0.95;
    }
    if (reactorRingMatRef.current) {
      reactorRingMatRef.current.emissiveIntensity = 1.3 + pulse * 0.65;
    }
    if (reactorHaloMatRef.current) {
      reactorHaloMatRef.current.opacity = 0.16 + pulse * 0.14;
    }

    // 7. Arm animations: relaxed idle, friendly greeting wave, subtle talking gestures
    const greeting = mood === 'greeting';
    const talking = mood === 'talking';
    const thinking = mood === 'thinking';

    // Viewer-right arm (robot's left arm, +X) handles the friendly greeting wave
    if (leftArmRef.current && leftForearmRef.current && leftHandRef.current) {
      const targetZ = greeting
        ? 1.38 + Math.sin(t * 7.2) * 0.08
        : talking
        ? 0.22 + Math.sin(t * 3.8 + 0.5) * 0.07
        : thinking
        ? 0.18
        : 0.16 + Math.sin(t * 1.1 + phase.current) * 0.015;
      const targetX = greeting ? -0.25 : talking ? -0.18 - Math.sin(t * 3.2) * 0.08 : -0.04;
      leftArmRef.current.rotation.z = damp(leftArmRef.current.rotation.z, targetZ, 5.5);
      leftArmRef.current.rotation.x = damp(leftArmRef.current.rotation.x, targetX, 5.5);

      const elbowZ = greeting
        ? 0.72 + Math.sin(t * 7.2) * 0.34
        : talking
        ? 0.08 + Math.sin(t * 4.4) * 0.1
        : -0.08;
      const elbowX = greeting ? -0.32 : talking ? -0.34 : -0.12;
      leftForearmRef.current.rotation.z = damp(leftForearmRef.current.rotation.z, elbowZ, 6.5);
      leftForearmRef.current.rotation.x = damp(leftForearmRef.current.rotation.x, elbowX, 5.5);

      leftHandRef.current.rotation.z = damp(
        leftHandRef.current.rotation.z,
        greeting ? Math.sin(t * 7.2 + 0.4) * 0.22 : 0,
        7
      );
    }

    // Viewer-left arm (robot's right arm, -X)
    if (rightArmRef.current && rightForearmRef.current && rightHandRef.current) {
      const targetZ = talking
        ? -0.22 - Math.sin(t * 3.8 + 1.4) * 0.07
        : thinking
        ? -0.25
        : -0.16 - Math.sin(t * 1.1 + phase.current + 1.0) * 0.015;
      const targetX = talking ? -0.16 + Math.sin(t * 3.1) * 0.07 : thinking ? -0.32 : -0.04;
      rightArmRef.current.rotation.z = damp(rightArmRef.current.rotation.z, targetZ, 5);
      rightArmRef.current.rotation.x = damp(rightArmRef.current.rotation.x, targetX, 5);

      const elbowZ = talking ? -0.08 - Math.sin(t * 4.2 + 1) * 0.09 : thinking ? -0.35 : 0.08;
      const elbowX = talking ? -0.3 : thinking ? -0.78 : -0.12;
      rightForearmRef.current.rotation.z = damp(rightForearmRef.current.rotation.z, elbowZ, 5.5);
      rightForearmRef.current.rotation.x = damp(rightForearmRef.current.rotation.x, elbowX, 5.5);
    }
  });

  return (
    <group ref={rootRef} name="LUMI_Robot">
      {/* ==================== HEAD GROUP ==================== */}
      <group ref={headRef} name="Head" position={[0, 0.625, 0]}>
        {/* Main pearl-white rounded helmet */}
        <mesh name="HelmetShell" geometry={geometries.helmet} material={materials.pearl} castShadow receiveShadow />

        {/* Forehead crown seam groove */}
        <mesh name="ForeheadSeam" geometry={geometries.crownSeam} material={materials.titanium} />

        {/* Glossy deep-black panoramic face visor */}
        <mesh name="FaceVisor" geometry={geometries.visor} material={materials.visor} />
        <mesh name="VisorBezel" geometry={geometries.visorBezel} material={materials.bezel} />

        {/* Rounded metallic cheek guards (Left & Right) + connecting chin lip */}
        <mesh
          name="CheekGuard_Right"
          material={materials.pearl}
          position={[-0.27, -0.175, 0.16]}
          rotation={[0, -0.28, 0.12]}
          scale={[0.125, 0.112, 0.132]}
          castShadow
        >
          <sphereGeometry args={[1, 32, 24]} />
        </mesh>
        <mesh
          name="CheekGuard_Left"
          material={materials.pearl}
          position={[0.27, -0.175, 0.16]}
          rotation={[0, 0.28, -0.12]}
          scale={[0.125, 0.112, 0.132]}
          castShadow
        >
          <sphereGeometry args={[1, 32, 24]} />
        </mesh>
        <mesh name="ChinLip" geometry={geometries.chinLip} material={materials.pearl} castShadow />

        {/* Circular mechanical ear modules with cyan illuminated rings */}
        {([-1, 1] as const).map((side) => (
          <group
            key={side}
            name={side === -1 ? 'EarModule_Right' : 'EarModule_Left'}
            position={[side * 0.372, -0.012, -0.01]}
            rotation={[0, side * (Math.PI / 2), 0]}
          >
            {/* Outer titanium collar */}
            <mesh material={materials.titanium} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.116, 0.12, 0.04, 40]} />
            </mesh>
            {/* Pearl trim ring */}
            <mesh material={materials.pearlTrim} position={[0, 0, 0.015]}>
              <torusGeometry args={[0.105, 0.011, 14, 48]} />
            </mesh>
            {/* Dark recessed backing */}
            <mesh material={materials.graphiteDark} position={[0, 0, 0.018]}>
              <circleGeometry args={[0.098, 48]} />
            </mesh>
            {/* Glowing cyan ear ring + soft halo */}
            <mesh material={materials.cyanStrip} position={[0, 0, 0.022]}>
              <torusGeometry args={[0.086, 0.0082, 14, 48]} />
            </mesh>
            <mesh material={materials.cyanHalo} position={[0, 0, 0.022]}>
              <torusGeometry args={[0.086, 0.016, 12, 48]} />
            </mesh>
            {/* Inner metallic cap */}
            <mesh material={materials.titanium} position={[0, 0, 0.021]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.072, 0.076, 0.016, 40]} />
            </mesh>
            <mesh material={materials.pearlTrim} position={[0, 0, 0.03]}>
              <circleGeometry args={[0.048, 36]} />
            </mesh>
          </group>
        ))}

        {/* Expressive cyan eyes + curved smiling mouth */}
        <group ref={eyesGroupRef} name="Eyes" position={[0, 0.02, 0.318]}>
          <group ref={leftEyeRef} name="Eye_Right" position={[-0.116, 0, -0.012]} rotation={[0, -0.24, 0]}>
            <mesh geometry={geometries.eye} material={materials.cyanCore} />
            <mesh geometry={geometries.eye} material={materials.cyanHalo} scale={[1.28, 1.24, 0.8]} position={[0, 0, -0.002]} />
          </group>
          <group ref={rightEyeRef} name="Eye_Left" position={[0.116, 0, -0.012]} rotation={[0, 0.24, 0]}>
            <mesh geometry={geometries.eye} material={materials.cyanCore} />
            <mesh geometry={geometries.eye} material={materials.cyanHalo} scale={[1.28, 1.24, 0.8]} position={[0, 0, -0.002]} />
          </group>
        </group>

        <group ref={mouthRef} name="Mouth" position={[0, -0.116, 0.31]}>
          <mesh geometry={geometries.mouth} material={materials.cyanCore} />
          <mesh geometry={geometries.mouth} material={materials.cyanHalo} scale={[1.18, 1.38, 1.1]} />
          {/* Rounded end caps for smooth smile */}
          <mesh material={materials.cyanCore} position={[-0.054, 0.002, 0.0036]}>
            <sphereGeometry args={[0.0105, 12, 10]} />
          </mesh>
          <mesh material={materials.cyanCore} position={[0.054, 0.002, 0.0036]}>
            <sphereGeometry args={[0.0105, 12, 10]} />
          </mesh>
        </group>
      </group>

      {/* ==================== NECK ==================== */}
      <group name="Neck" position={[0, 0.275, 0]}>
        <mesh material={materials.graphiteDark}>
          <cylinderGeometry args={[0.074, 0.088, 0.115, 32]} />
        </mesh>
        {[0.026, 0, -0.026].map((ny, i) => (
          <mesh key={i} material={i === 1 ? materials.titanium : materials.graphite} position={[0, ny, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.081, 0.01, 12, 36]} />
          </mesh>
        ))}
      </group>

      {/* ==================== TORSO, REACTOR & WAIST ==================== */}
      <group ref={torsoRef} name="Torso" position={[0, 0.02, 0]}>
        {/* Sculpted pearl-white chest armour */}
        <mesh name="ChestArmour" geometry={geometries.chestArmour} material={materials.pearl} castShadow receiveShadow />

        {/* Collar bezel ring */}
        <mesh material={materials.graphite} position={[0, 0.212, 0]} rotation={[Math.PI / 2 + 0.06, 0, 0]}>
          <torusGeometry args={[0.092, 0.013, 12, 36]} />
        </mesh>

        {/* Shoulder socket dark recesses */}
        {([-1, 1] as const).map((side) => (
          <mesh
            key={side}
            material={materials.graphiteDark}
            position={[side * 0.195, 0.145, 0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.066, 0.066, 0.036, 28]} />
          </mesh>
        ))}

        {/* Chest Reactor with multiple concentric metallic rings */}
        <group name="ChestReactor" position={[0, 0.09, 0.148]} rotation={[-0.14, 0, 0]}>
          {/* Outer pearl-silver sculpted ring */}
          <mesh material={materials.pearlTrim}>
            <torusGeometry args={[0.082, 0.0085, 14, 48]} />
          </mesh>
          {/* Dark recessed housing */}
          <mesh material={materials.graphiteDark} position={[0, 0, -0.002]}>
            <circleGeometry args={[0.078, 48]} />
          </mesh>
          {/* Titanium concentric ring */}
          <mesh material={materials.titanium} position={[0, 0, 0.004]}>
            <torusGeometry args={[0.064, 0.0068, 14, 48]} />
          </mesh>
          {/* Glowing cyan concentric accent ring */}
          <mesh position={[0, 0, 0.007]}>
            <torusGeometry args={[0.05, 0.0042, 12, 48]} />
            <meshStandardMaterial
              ref={reactorRingMatRef}
              color={PALETTE.cyan}
              emissive={PALETTE.cyanEmissive}
              emissiveIntensity={1.6}
              toneMapped={false}
            />
          </mesh>
          {/* Inner dark bezel */}
          <mesh material={materials.bezel} position={[0, 0, 0.007]}>
            <torusGeometry args={[0.041, 0.0048, 12, 48]} />
          </mesh>
          {/* Glowing cyan domed reactor core */}
          <mesh position={[0, 0, 0.006]} scale={[1, 1, 0.36]}>
            <sphereGeometry args={[0.038, 32, 24]} />
            <meshStandardMaterial
              ref={reactorCoreMatRef}
              color={PALETTE.cyan}
              emissive={PALETTE.cyanEmissive}
              emissiveIntensity={2.1}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, 0, 0.011]}>
            <circleGeometry args={[0.058, 36]} />
            <meshBasicMaterial
              ref={reactorHaloMatRef}
              color={PALETTE.cyanEmissive}
              transparent
              opacity={0.22}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Narrow, mechanically segmented waist / abdomen */}
        <group name="SegmentedWaist">
          <mesh material={materials.graphiteDark} position={[0, -0.072, 0]} scale={[1, 1, 0.78]}>
            <cylinderGeometry args={[0.124, 0.118, 0.165, 32]} />
          </mesh>
          <mesh name="AbdomenPlate_Top" geometry={geometries.ribTop} material={materials.graphite} position={[0, -0.022, 0]} />
          <mesh name="AbdomenPlate_Mid" geometry={geometries.ribMid} material={materials.graphite} position={[0, -0.07, 0]} />
          <mesh name="AbdomenPlate_Bot" geometry={geometries.ribBot} material={materials.graphite} position={[0, -0.118, 0]} />
        </group>

        {/* Sculpted pelvis / hip assembly */}
        <mesh name="Pelvis" geometry={geometries.pelvis} material={materials.pearl} position={[0, -0.195, 0]} castShadow />
      </group>

      {/* ==================== ARMS & HANDS ==================== */}
      {/* Viewer-left arm = Robot's Right Arm (side = -1) */}
      <group ref={rightArmRef} name="Arm_Right" position={[-0.242, 0.165, 0]} rotation={[-0.04, 0, -0.16]}>
        <mesh name="Shoulder_Right" material={materials.titanium} castShadow>
          <sphereGeometry args={[0.072, 32, 24]} />
        </mesh>
        <mesh material={materials.graphiteDark} position={[0.028, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.056, 0.056, 0.03, 24]} />
        </mesh>
        <mesh name="UpperArm_Right" geometry={geometries.upperArm} material={materials.pearl} position={[0, -0.036, 0]} castShadow />

        {/* Elbow mechanical joint */}
        <group position={[0, -0.232, 0]}>
          <mesh material={materials.graphite} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.042, 0.042, 0.082, 24]} />
          </mesh>
          <mesh material={materials.titanium} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.032, 0.032, 0.088, 24]} />
          </mesh>
        </group>

        {/* Forearm + cyan cuff + 5-finger hand */}
        <group ref={rightForearmRef} name="ForearmGroup_Right" position={[0, -0.232, 0]} rotation={[-0.12, 0, 0.08]}>
          <mesh name="Forearm_Right" geometry={geometries.forearm} material={materials.pearl} position={[0, -0.02, 0]} castShadow />
          <mesh geometry={geometries.forearmCyanRight} material={materials.cyanStrip} position={[0, -0.02, 0]} />
          <group ref={rightHandRef} position={[0, -0.222, 0]}>
            <mesh material={materials.graphite}>
              <sphereGeometry args={[0.032, 20, 16]} />
            </mesh>
            <ArticulatedHand side={-1} materials={{ pearl: materials.pearl, graphite: materials.graphite }} />
          </group>
        </group>
      </group>

      {/* Viewer-right arm = Robot's Left Arm (side = +1) */}
      <group ref={leftArmRef} name="Arm_Left" position={[0.242, 0.165, 0]} rotation={[-0.04, 0, 0.16]}>
        <mesh name="Shoulder_Left" material={materials.titanium} castShadow>
          <sphereGeometry args={[0.072, 32, 24]} />
        </mesh>
        <mesh material={materials.graphiteDark} position={[-0.028, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.056, 0.056, 0.03, 24]} />
        </mesh>
        <mesh name="UpperArm_Left" geometry={geometries.upperArm} material={materials.pearl} position={[0, -0.036, 0]} castShadow />

        {/* Elbow mechanical joint */}
        <group position={[0, -0.232, 0]}>
          <mesh material={materials.graphite} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.042, 0.042, 0.082, 24]} />
          </mesh>
          <mesh material={materials.titanium} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.032, 0.032, 0.088, 24]} />
          </mesh>
        </group>

        {/* Forearm + cyan cuff + 5-finger hand */}
        <group ref={leftForearmRef} name="ForearmGroup_Left" position={[0, -0.232, 0]} rotation={[-0.12, 0, -0.08]}>
          <mesh name="Forearm_Left" geometry={geometries.forearm} material={materials.pearl} position={[0, -0.02, 0]} castShadow />
          <mesh geometry={geometries.forearmCyanLeft} material={materials.cyanStrip} position={[0, -0.02, 0]} />
          <group ref={leftHandRef} position={[0, -0.222, 0]}>
            <mesh material={materials.graphite}>
              <sphereGeometry args={[0.032, 20, 16]} />
            </mesh>
            <ArticulatedHand side={1} materials={{ pearl: materials.pearl, graphite: materials.graphite }} />
          </group>
        </group>
      </group>

      {/* ==================== LEGS & FEET ==================== */}
      {([-1, 1] as const).map((side) => (
        <group
          key={side}
          name={side === -1 ? 'Leg_Right' : 'Leg_Left'}
          position={[side * 0.122, -0.245, 0]}
          rotation={[0, side * 0.07, side * 0.032]}
        >
          {/* Hip ball joint */}
          <mesh material={materials.graphiteDark}>
            <sphereGeometry args={[0.062, 24, 20]} />
          </mesh>

          {/* Thigh armour */}
          <mesh name="Thigh" geometry={geometries.thigh} material={materials.pearl} position={[0, -0.022, 0]} castShadow />

          {/* Mechanical knee joint + protective knee shield */}
          <group name="Knee" position={[0, -0.288, 0]}>
            <mesh material={materials.graphite} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.054, 0.054, 0.088, 24]} />
            </mesh>
            <mesh material={materials.graphiteDark} position={[0, 0, 0.034]} scale={[1.08, 1.08, 0.7]}>
              <sphereGeometry args={[0.054, 20, 16]} />
            </mesh>
            <mesh
              name="KneeGuard"
              geometry={geometries.kneeGuard}
              material={materials.pearl}
              position={[0, 0.004, 0.048]}
              castShadow
            />
          </group>

          {/* Lower leg / shin armour */}
          <group name="Shin" position={[0, -0.31, 0]}>
            <mesh geometry={geometries.shin} material={materials.pearl} castShadow />
            <mesh material={materials.graphite} position={[0, -0.105, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.064, 0.0035, 10, 32]} />
            </mesh>
          </group>

          {/* Ankle + contoured futuristic rounded foot (kept level to floor) */}
          <group
            name={side === -1 ? 'Foot_Right' : 'Foot_Left'}
            position={[0, -0.578, 0]}
            rotation={[0, 0, -side * 0.032]}
          >
            <mesh material={materials.graphite}>
              <sphereGeometry args={[0.048, 20, 16]} />
            </mesh>
            <mesh material={materials.titanium} position={[0, -0.024, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.052, 0.008, 10, 28]} />
            </mesh>
            {/* Pearl-white rounded futuristic upper */}
            <mesh geometry={geometries.footUpper} material={materials.pearl} position={[0, -0.118, 0.008]} castShadow />
            {/* Instep panel seam */}
            <mesh material={materials.graphite} position={[0, -0.09, 0.068]} rotation={[0.45, 0, 0]} scale={[1.05, 0.7, 1]}>
              <torusGeometry args={[0.05, 0.0032, 8, 24, Math.PI]} />
            </mesh>
            {/* Dark graphite flat sole pad */}
            <mesh geometry={geometries.footSole} material={materials.graphite} position={[0, -0.136, 0.008]} castShadow receiveShadow />
          </group>
        </group>
      ))}
    </group>
  );
}

export default function LumiRobot3D({
  mood = 'idle',
  compact = false,
  interactive = false,
  resetSignal = 0,
}: {
  mood?: RobotMood;
  compact?: boolean;
  interactive?: boolean;
  resetSignal?: number;
}) {
  return (
    <div className={compact ? 'h-full w-full' : 'h-full w-full'} aria-label="Animated 3D LUMI robot" role="img">
      <Canvas
        camera={{ position: [0, 0, 3.62], fov: 34, near: 0.1, far: 30 }}
        dpr={[1, 2]}
        shadows
        gl={{
          alpha: true,
          antialias: true,
          preserveDrawingBuffer: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
        }}
      >
        <StudioEnvironment />
        <ResponsiveCameraRig interactive={interactive} resetSignal={resetSignal} />

        {/* Balanced studio three-point lighting + subtle cyan rim accent */}
        <hemisphereLight args={['#f0f8ff', '#16202a', 0.55]} />
        <ambientLight intensity={0.28} />
        <directionalLight position={[2.8, 4.2, 4.5]} intensity={1.75} color="#ffffff" castShadow />
        <directionalLight position={[-3.2, 1.8, -1.6]} intensity={0.95} color="#a8e8ff" />
        <directionalLight position={[0, 3.5, -3.5]} intensity={0.65} color="#d6f0ff" />
        <pointLight position={[0, 0.15, 2.2]} intensity={0.45} color="#5ff3f8" distance={4.5} decay={2} />

        <Suspense fallback={null}>
          <RobotModel mood={mood} />
        </Suspense>
      </Canvas>
    </div>
  );
}
