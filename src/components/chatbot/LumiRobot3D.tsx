'use client';

import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type RobotMood = 'idle' | 'greeting' | 'listening' | 'thinking' | 'talking';

const C = {
  shell: '#edf4f8',
  white: '#ffffff',
  silver: '#9fb4c2',
  joint: '#172b3a',
  visor: '#020d19',
  blue: '#12c9ff',
  blueGlow: '#008dff',
  rose: '#ff39bd',
};

function LumeaRobot({ mood }: { mood: RobotMood }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const leftForearm = useRef<THREE.Group>(null);
  const rightForearm = useRef<THREE.Group>(null);
  const mouth = useRef<THREE.Mesh>(null);
  const eyeLeft = useRef<THREE.MeshBasicMaterial>(null);
  const eyeRight = useRef<THREE.MeshBasicMaterial>(null);
  const chestLight = useRef<THREE.MeshBasicMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const blink = useRef({ next: 2.5, start: -10 });
  const phase = useRef(Math.random() * 6);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.current.y = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    const damp = (a: number, b: number, speed = 6) => THREE.MathUtils.damp(a, b, speed, delta);
    if (root.current) {
      root.current.position.y = damp(root.current.position.y, Math.sin(t * 1.15 + phase.current) * 0.025, 2.4);
      root.current.rotation.y = damp(root.current.rotation.y, pointer.current.x * 0.12, 2.5);
      root.current.rotation.z = damp(root.current.rotation.z, Math.sin(t * 0.55 + phase.current) * 0.012, 2);
    }
    if (head.current) {
      head.current.rotation.y = damp(head.current.rotation.y, THREE.MathUtils.clamp(pointer.current.x, -1, 1) * 0.2, 3);
      head.current.rotation.x = damp(head.current.rotation.x, -pointer.current.y * 0.07 + (mood === 'talking' ? Math.sin(t * 4) * 0.018 : 0), 3);
      head.current.rotation.z = damp(head.current.rotation.z, mood === 'thinking' ? 0.16 : mood === 'listening' ? -0.08 : 0, 3);
    }
    if (eyes.current) {
      eyes.current.position.x = damp(eyes.current.position.x, pointer.current.x * 0.035, 8);
      eyes.current.position.y = damp(eyes.current.position.y, 0.015 - pointer.current.y * 0.02, 8);
      if (t > blink.current.next) {
        blink.current.start = t;
        blink.current.next = t + 2.8 + Math.random() * 3;
      }
      const age = t - blink.current.start;
      const blinkScale = age >= 0 && age < 0.16 ? 0.08 + 0.92 * Math.abs(age / 0.16 * 2 - 1) : 1;
      eyes.current.scale.y = damp(eyes.current.scale.y, blinkScale, 18);
    }
    const wave = mood === 'greeting';
    const talk = mood === 'talking';
    if (leftArm.current) leftArm.current.rotation.z = damp(leftArm.current.rotation.z, wave ? -1.0 + Math.sin(t * 8) * 0.24 : talk ? -0.24 + Math.sin(t * 4) * 0.08 : 0.06, 5);
    if (rightArm.current) rightArm.current.rotation.z = damp(rightArm.current.rotation.z, mood === 'thinking' ? 0.55 : talk ? 0.28 + Math.sin(t * 4 + 1) * 0.08 : -0.06, 5);
    if (leftForearm.current) leftForearm.current.rotation.z = damp(leftForearm.current.rotation.z, wave ? -0.35 + Math.sin(t * 8 + 0.5) * 0.14 : -0.04, 5);
    if (rightForearm.current) rightForearm.current.rotation.z = damp(rightForearm.current.rotation.z, mood === 'thinking' ? -0.75 : talk ? -0.2 : 0.05, 5);

    const glow = mood === 'thinking' ? '#b99aff' : mood === 'listening' ? '#48e8d5' : mood === 'greeting' ? '#8df3c1' : C.blue;
    if (eyeLeft.current) eyeLeft.current.color.lerp(new THREE.Color(glow), 1 - Math.exp(-delta * 8));
    if (eyeRight.current) eyeRight.current.color.lerp(new THREE.Color(glow), 1 - Math.exp(-delta * 8));
    if (chestLight.current) {
      chestLight.current.color.lerp(new THREE.Color(glow), 1 - Math.exp(-delta * 6));
      chestLight.current.opacity = 0.8 + Math.sin(t * 2.5) * 0.18;
    }
    if (mouth.current) {
      mouth.current.scale.y = damp(mouth.current.scale.y, talk ? 1 + Math.abs(Math.sin(t * 10)) * 2.5 : 1, 12);
    }
  });

  const shellMat = <meshStandardMaterial color={C.shell} metalness={0.62} roughness={0.22} />;
  const jointMat = <meshStandardMaterial color={C.joint} metalness={0.82} roughness={0.24} />;
  const silverMat = <meshStandardMaterial color={C.silver} metalness={0.88} roughness={0.2} />;

  return (
    <group ref={root}>
      {/* Long, narrow legs and compact floating boots */}
      <group position={[0, -0.48, 0]}>
        <mesh position={[0, 0.02, 0]} scale={[0.22, 0.105, 0.16]}><sphereGeometry args={[1, 32, 24]} />{jointMat}</mesh>
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.135, -0.08, 0]}>
            <mesh position={[0, -0.19, 0]}><capsuleGeometry args={[0.058, 0.28, 6, 12]} />{shellMat}</mesh>
            <mesh position={[0, -0.34, 0.015]}><sphereGeometry args={[0.061, 24, 18]} />{silverMat}</mesh>
            <mesh position={[0, -0.48, 0.07]}><boxGeometry args={[0.15, 0.075, 0.24]} />{shellMat}</mesh>
            <mesh position={[0, -0.48, 0.194]}><boxGeometry args={[0.08, 0.009, 0.008]} /><meshBasicMaterial color={C.blue} toneMapped={false} /></mesh>
          </group>
        ))}
      </group>

      {/* Athletic tapered torso: narrow waist, defined upper chest */}
      <group>
        <mesh position={[0, -0.12, 0]}><cylinderGeometry args={[0.145, 0.205, 0.48, 40, 1]} />{shellMat}</mesh>
        <mesh position={[0, 0.095, 0]} scale={[1.18, 0.72, 1.05]}><sphereGeometry args={[0.19, 40, 24]} />{shellMat}</mesh>
        <mesh position={[0, -0.12, 0.145]}><cylinderGeometry args={[0.11, 0.14, 0.32, 32]} /><meshStandardMaterial color="#dce8ef" metalness={0.72} roughness={0.2} /></mesh>
        <mesh position={[0, -0.12, 0.258]}><circleGeometry args={[0.052, 40]} /><meshBasicMaterial color={C.blue} toneMapped={false} /></mesh>
        <mesh position={[0, -0.12, 0.266]}><torusGeometry args={[0.078, 0.006, 8, 48]} /><meshBasicMaterial color={C.blue} toneMapped={false} /></mesh>
        {/* Minimal L mark on the chest */}
        <mesh position={[-0.035, 0.02, 0.26]}><boxGeometry args={[0.018, 0.105, 0.012]} /><meshBasicMaterial color={C.blue} toneMapped={false} /></mesh>
        <mesh position={[0.012, -0.025, 0.26]}><boxGeometry args={[0.08, 0.018, 0.012]} /><meshBasicMaterial color={C.blue} toneMapped={false} /></mesh>
        <mesh position={[0, 0.34, 0]}><cylinderGeometry args={[0.09, 0.11, 0.16, 32]} />{jointMat}</mesh>
      </group>

      {/* Slim articulated arms, with smaller shoulder armour */}
      <group ref={leftArm} position={[-0.235, 0.12, 0]}>
        <mesh scale={[0.105, 0.12, 0.105]}><sphereGeometry args={[1, 32, 24]} />{silverMat}</mesh>
        <mesh position={[0, -0.17, 0]}><capsuleGeometry args={[0.052, 0.2, 6, 12]} />{shellMat}</mesh>
        <mesh position={[0, -0.3, 0]}><sphereGeometry args={[0.052, 24, 18]} />{jointMat}</mesh>
        <group ref={leftForearm} position={[0, -0.31, 0]}>
          <mesh position={[0, -0.14, 0]}><capsuleGeometry args={[0.047, 0.2, 6, 12]} />{shellMat}</mesh>
          <mesh position={[0, -0.29, 0.025]}><sphereGeometry args={[0.052, 24, 18]} />{silverMat}</mesh>
          {[-1, 0, 1].map((f) => <mesh key={f} position={[f * 0.033, -0.34, 0.04]} rotation={[0, 0, f * -0.12]}><capsuleGeometry args={[0.014, 0.055, 4, 8]} />{shellMat}</mesh>)}
        </group>
      </group>
      <group ref={rightArm} position={[0.235, 0.12, 0]}>
        <mesh scale={[0.105, 0.12, 0.105]}><sphereGeometry args={[1, 32, 24]} />{silverMat}</mesh>
        <mesh position={[0, -0.17, 0]}><capsuleGeometry args={[0.052, 0.2, 6, 12]} />{shellMat}</mesh>
        <mesh position={[0, -0.3, 0]}><sphereGeometry args={[0.052, 24, 18]} />{jointMat}</mesh>
        <group ref={rightForearm} position={[0, -0.31, 0]}>
          <mesh position={[0, -0.14, 0]}><capsuleGeometry args={[0.047, 0.2, 6, 12]} />{shellMat}</mesh>
          <mesh position={[0, -0.29, 0.025]}><sphereGeometry args={[0.052, 24, 18]} />{silverMat}</mesh>
          {[-1, 0, 1].map((f) => <mesh key={f} position={[f * 0.033, -0.34, 0.04]} rotation={[0, 0, f * -0.12]}><capsuleGeometry args={[0.014, 0.055, 4, 8]} />{shellMat}</mesh>)}
        </group>
      </group>

      {/* Large expressive helmet and panoramic dark glass face */}
      <group ref={head} position={[0, 0.72, 0]}>
        <mesh scale={[0.43, 0.39, 0.34]}><sphereGeometry args={[1, 64, 48]} />{shellMat}</mesh>
        <mesh position={[0, 0.27, 0.075]} scale={[0.29, 0.14, 0.25]}><sphereGeometry args={[1, 48, 32]} /><meshStandardMaterial color={C.white} metalness={0.55} roughness={0.18} /></mesh>
        <mesh position={[0, 0.015, 0.278]} scale={[0.93, 0.78, 0.36]}><sphereGeometry args={[0.39, 64, 48]} /><meshPhysicalMaterial color={C.visor} metalness={0.35} roughness={0.12} clearcoat={1} clearcoatRoughness={0.06} /></mesh>
        <mesh position={[0, -0.015, 0.29]} scale={[0.83, 0.68, 0.33]}><sphereGeometry args={[0.39, 64, 48]} /><meshPhysicalMaterial color="#061827" metalness={0.3} roughness={0.14} clearcoat={1} /></mesh>
        {/* Side audio discs */}
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.425, -0.015, 0.015]} rotation={[0, 0, Math.PI / 2]}>
            <mesh><cylinderGeometry args={[0.105, 0.105, 0.105, 40]} />{silverMat}</mesh>
            <mesh position={[0, 0.06, 0]}><torusGeometry args={[0.085, 0.012, 8, 40]} /><meshBasicMaterial color={s === -1 ? C.blue : C.rose} toneMapped={false} /></mesh>
            <mesh position={[0, 0.061, 0]}><circleGeometry args={[0.045, 32]} /><meshBasicMaterial color={C.joint} /></mesh>
          </group>
        ))}
        {/* Animated cyan eyes and small friendly smile */}
        <group ref={eyes} position={[0, 0.025, 0.555]}>
          <mesh position={[-0.145, 0, 0]} scale={[1, 1.55, 0.4]}><sphereGeometry args={[0.052, 32, 24]} /><meshBasicMaterial ref={eyeLeft} color={C.blue} toneMapped={false} /></mesh>
          <mesh position={[0.145, 0, 0]} scale={[1, 1.55, 0.4]}><sphereGeometry args={[0.052, 32, 24]} /><meshBasicMaterial ref={eyeRight} color={C.blue} toneMapped={false} /></mesh>
          <mesh ref={mouth} position={[0, -0.13, 0]} scale={[1, 1, 0.5]}><capsuleGeometry args={[0.009, 0.055, 4, 10]} /><meshBasicMaterial color={C.blue} toneMapped={false} /></mesh>
        </group>
        <mesh position={[0, -0.31, 0.25]}><boxGeometry args={[0.16, 0.012, 0.012]} /><meshBasicMaterial color={C.blue} toneMapped={false} /></mesh>
      </group>
    </group>
  );
}

export default function LumiRobot3D({ mood = 'idle', compact = false }: { mood?: RobotMood; compact?: boolean }) {
  return (
    <div className={compact ? 'h-12 w-12' : 'h-full w-full'} aria-label="Animated 3D LUMI robot" role="img">
      <Canvas camera={{ position: [0, 0, 3.9], fov: 37 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <hemisphereLight args={['#eafaff', '#142437', 1.1]} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <directionalLight position={[-3, 1.5, -2]} intensity={1.2} color="#65cfff" />
        <pointLight position={[-1.5, 0.5, 2]} intensity={0.6} color={C.blue} distance={5} />
        <pointLight position={[1.5, -0.5, 1.5]} intensity={0.32} color={C.rose} distance={4} />
        <LumeaRobot mood={mood} />
      </Canvas>
    </div>
  );
}
