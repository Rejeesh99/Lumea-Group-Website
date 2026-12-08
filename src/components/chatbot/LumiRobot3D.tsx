'use client';

import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type RobotMood = 'idle' | 'greeting' | 'listening' | 'thinking' | 'talking';

const CYAN = '#08bfff';
const BLUE = '#087cff';

function MasterLumea({ mood }: { mood: RobotMood }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const leftForearm = useRef<THREE.Group>(null);
  const rightForearm = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const blink = useRef({ next: 2.5, start: -10 });
  const eyeL = useRef<THREE.Mesh>(null);
  const eyeR = useRef<THREE.Mesh>(null);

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
    const damp = (a: number, b: number, s = 5) => THREE.MathUtils.damp(a, b, s, delta);
    if (root.current) {
      root.current.position.y = damp(root.current.position.y, Math.sin(t * 1.1) * 0.018, 2);
      root.current.rotation.y = damp(root.current.rotation.y, pointer.current.x * 0.055, 2);
    }
    if (head.current) {
      head.current.rotation.y = damp(head.current.rotation.y, pointer.current.x * 0.14, 3);
      head.current.rotation.x = damp(head.current.rotation.x, -pointer.current.y * 0.06 + (mood === 'talking' ? Math.sin(t * 4) * 0.012 : 0), 3);
      head.current.rotation.z = damp(head.current.rotation.z, mood === 'thinking' ? 0.1 : 0, 3);
    }
    if (eyes.current) {
      if (t > blink.current.next) {
        blink.current.start = t;
        blink.current.next = t + 2.8 + Math.random() * 3;
      }
      const age = t - blink.current.start;
      const blinkY = age >= 0 && age < 0.14 ? 0.08 + 0.92 * Math.abs(age / 0.14 * 2 - 1) : 1;
      eyes.current.scale.y = damp(eyes.current.scale.y, blinkY, 18);
      eyes.current.position.x = damp(eyes.current.position.x, pointer.current.x * 0.012, 7);
    }
    const wave = mood === 'greeting';
    if (leftArm.current) leftArm.current.rotation.z = damp(leftArm.current.rotation.z, wave ? -0.8 + Math.sin(t * 7) * 0.18 : mood === 'talking' ? -0.12 + Math.sin(t * 3) * 0.06 : 0.08, 4);
    if (rightArm.current) rightArm.current.rotation.z = damp(rightArm.current.rotation.z, mood === 'thinking' ? 0.35 : mood === 'talking' ? 0.16 : -0.08, 4);
    if (leftForearm.current) leftForearm.current.rotation.z = damp(leftForearm.current.rotation.z, wave ? -0.3 + Math.sin(t * 7 + 0.4) * 0.12 : -0.04, 4);
    if (rightForearm.current) rightForearm.current.rotation.z = damp(rightForearm.current.rotation.z, mood === 'thinking' ? -0.45 : 0.04, 4);
    if (leftLeg.current) leftLeg.current.rotation.z = damp(leftLeg.current.rotation.z, Math.sin(t * 1.1) * 0.018, 2);
    if (rightLeg.current) rightLeg.current.rotation.z = damp(rightLeg.current.rotation.z, -Math.sin(t * 1.1) * 0.018, 2);
  });

  const shell = <meshStandardMaterial color="#eef3f7" metalness={0.68} roughness={0.22} />;
  const brightShell = <meshStandardMaterial color="#ffffff" metalness={0.52} roughness={0.19} />;
  const edge = <meshStandardMaterial color="#a9bdcc" metalness={0.78} roughness={0.24} />;
  const dark = <meshStandardMaterial color="#080f1b" metalness={0.62} roughness={0.31} />;
  const joint = <meshStandardMaterial color="#182738" metalness={0.76} roughness={0.28} />;
  const glow = <meshBasicMaterial color={CYAN} toneMapped={false} />;
  const visor = <meshPhysicalMaterial color="#010713" metalness={0.48} roughness={0.08} clearcoat={1} clearcoatRoughness={0.025} />;

  return (
    <group ref={root} scale={1.02} position={[0, -0.10, 0]}>
      {/* Compact waist and layered black mechanical abdomen */}
      <mesh position={[0, -0.27, 0]} scale={[0.255, 0.38, 0.16]}><capsuleGeometry args={[0.5, 1, 8, 20]} />{dark}</mesh>
      <mesh position={[0, -0.23, 0.125]} scale={[0.22, 0.25, 0.055]}><sphereGeometry args={[1, 40, 24]} />{joint}</mesh>
      {[-1, 1].map(s => <mesh key={s} position={[s * 0.105, -0.28, 0.18]} rotation={[0, 0, s * -0.12]} scale={[0.105, 0.18, 0.035]}><sphereGeometry args={[1, 32, 20]} />{edge}</mesh>)}
      <mesh position={[0, -0.49, 0.015]} scale={[0.27, 0.14, 0.17]}><sphereGeometry args={[1, 40, 24]} />{dark}</mesh>
      <mesh position={[0, -0.53, 0.17]} scale={[0.19, 0.075, 0.035]}><sphereGeometry args={[1, 32, 20]} />{shell}</mesh>

      {/* Broad, sculpted chest cuirass and LUMEA emblem */}
      <mesh position={[0, 0.075, 0.045]} scale={[0.37, 0.29, 0.19]}><sphereGeometry args={[1, 56, 36]} />{dark}</mesh>
      <mesh position={[0, 0.115, 0.16]} scale={[0.34, 0.245, 0.115]}><sphereGeometry args={[1, 56, 36]} />{brightShell}</mesh>
      <mesh position={[0, 0.11, 0.267]} scale={[0.29, 0.195, 0.018]}><sphereGeometry args={[1, 48, 28]} /><meshBasicMaterial color="#eaf8ff" toneMapped={false} /></mesh>
      {/* Three flowing blue petals evoke the LUMEA mark */}
      <mesh position={[-0.035, 0.105, 0.292]} rotation={[0, 0, 0.28]} scale={[0.085, 0.12, 0.012]}><sphereGeometry args={[1, 32, 24]} /><meshBasicMaterial color="#087dce" toneMapped={false} /></mesh>
      <mesh position={[0.045, 0.105, 0.294]} rotation={[0, 0, -0.38]} scale={[0.075, 0.115, 0.012]}><sphereGeometry args={[1, 32, 24]} /><meshBasicMaterial color="#19c9ff" toneMapped={false} /></mesh>
      <mesh position={[0.005, 0.035, 0.296]} rotation={[0, 0, 0.12]} scale={[0.06, 0.085, 0.012]}><sphereGeometry args={[1, 32, 24]} /><meshBasicMaterial color="#36a9f5" toneMapped={false} /></mesh>

      {/* Shoulder shells: wide, angular silhouette of the master robot */}
      {([-1, 1] as const).map(s => (
        <group key={s} position={[s * 0.355, 0.22, 0.015]} rotation={[0, 0, s * -0.13]}>
          <mesh scale={[0.19, 0.17, 0.19]}><sphereGeometry args={[1, 40, 28]} />{dark}</mesh>
          <mesh position={[0, 0.025, 0.045]} scale={[0.185, 0.13, 0.17]} rotation={[0, 0, s * 0.08]}><sphereGeometry args={[1, 40, 28]} />{brightShell}</mesh>
          <mesh position={[s * 0.015, 0.105, 0.045]} rotation={[0, 0, s * -0.2]} scale={[0.16, 0.055, 0.11]}><sphereGeometry args={[1, 32, 20]} />{edge}</mesh>
          <mesh position={[0, -0.17, 0]}><sphereGeometry args={[0.09, 32, 24]} />{joint}</mesh>
        </group>
      ))}

      {/* Neck collar */}
      <mesh position={[0, 0.39, 0.005]}><cylinderGeometry args={[0.105, 0.12, 0.18, 32]} />{dark}</mesh>
      <mesh position={[0, 0.405, 0.025]}><torusGeometry args={[0.108, 0.018, 10, 40]} />{edge}</mesh>
      <mesh position={[0, 0.405, 0.145]}><boxGeometry args={[0.12, 0.018, 0.018]} />{glow}</mesh>

      {/* Helmet: rounded white shell, dark panoramic visor and two distinct eyes */}
      <group ref={head} position={[0, 0.84, 0]} scale={0.86}>
        <mesh scale={[0.345, 0.355, 0.285]}><sphereGeometry args={[1, 64, 48]} />{brightShell}</mesh>
        <mesh position={[0, -0.015, 0.205]} scale={[0.315, 0.245, 0.105]}><sphereGeometry args={[1, 64, 40]} />{visor}</mesh>
        <mesh position={[0, 0.198, 0.17]} rotation={[0.12, 0, 0]} scale={[0.28, 0.09, 0.15]}><sphereGeometry args={[1, 48, 28]} />{shell}</mesh>
        <mesh position={[0, -0.232, 0.17]} scale={[0.245, 0.055, 0.11]}><sphereGeometry args={[1, 40, 24]} />{edge}</mesh>
        <group ref={eyes}>
          <mesh ref={eyeL} position={[-0.125, 0.015, 0.302]} rotation={[0, 0, 0.16]} scale={[0.078, 0.033, 0.014]}><sphereGeometry args={[1, 32, 24]} />{glow}</mesh>
          <mesh ref={eyeR} position={[0.125, 0.015, 0.302]} rotation={[0, 0, -0.16]} scale={[0.078, 0.033, 0.014]}><sphereGeometry args={[1, 32, 24]} />{glow}</mesh>
          <mesh position={[-0.125, 0.015, 0.314]} rotation={[0, 0, 0.16]} scale={[0.06, 0.012, 0.006]}><sphereGeometry args={[1, 24, 16]} /><meshBasicMaterial color="#d8fbff" toneMapped={false} /></mesh>
          <mesh position={[0.125, 0.015, 0.314]} rotation={[0, 0, -0.16]} scale={[0.06, 0.012, 0.006]}><sphereGeometry args={[1, 24, 16]} /><meshBasicMaterial color="#d8fbff" toneMapped={false} /></mesh>
        </group>
        {/* Circular illuminated audio/temple modules */}
        {([-1, 1] as const).map(s => (
          <group key={s} position={[s * 0.326, -0.015, 0.005]}>
            <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.112, 0.112, 0.095, 48]} />{dark}</mesh>
            <mesh position={[s * 0.052, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.086, 0.086, 0.025, 48]} />{edge}</mesh>
            <mesh position={[s * 0.068, 0, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.074, 0.012, 10, 48]} />{glow}</mesh>
            <mesh position={[s * 0.083, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.046, 0.046, 0.01, 40]} />{joint}</mesh>
          </group>
        ))}
        <mesh position={[0, 0.325, 0.035]} scale={[0.09, 0.025, 0.07]}><sphereGeometry args={[1, 32, 20]} />{edge}</mesh>
      </group>

      {/* Articulated arms with white upper-arm and forearm armour */}
      {([-1, 1] as const).map(s => (
        <group key={s} position={[s * 0.47, 0.18, 0.005]}>
          <group ref={s === -1 ? leftArm : rightArm}>
            <mesh position={[s * 0.095, -0.13, 0]} rotation={[0, 0, s * -0.42]}><capsuleGeometry args={[0.082, 0.22, 8, 20]} />{dark}</mesh>
            <mesh position={[s * 0.095, -0.13, 0.045]} rotation={[0, 0, s * -0.42]} scale={[1.12, 1.06, 0.9]}><capsuleGeometry args={[0.077, 0.22, 8, 20]} />{shell}</mesh>
            <mesh position={[s * 0.19, -0.29, 0.015]}><sphereGeometry args={[0.075, 32, 24]} />{joint}</mesh>
            <group ref={s === -1 ? leftForearm : rightForearm} position={[s * 0.19, -0.3, 0]}>
              <mesh position={[s * 0.065, -0.14, 0]} rotation={[0, 0, s * -0.18]}><capsuleGeometry args={[0.073, 0.24, 8, 20]} />{dark}</mesh>
              <mesh position={[s * 0.065, -0.14, 0.045]} rotation={[0, 0, s * -0.18]} scale={[1.12, 1.08, 0.9]}><capsuleGeometry args={[0.069, 0.24, 8, 20]} />{brightShell}</mesh>
              <mesh position={[s * 0.065, -0.14, 0.115]} rotation={[0, 0, s * -0.18]}><boxGeometry args={[0.018, 0.22, 0.012]} />{glow}</mesh>
              <mesh position={[s * 0.075, -0.31, 0.015]}><sphereGeometry args={[0.068, 28, 20]} />{joint}</mesh>
              {/* Palm and individually articulated fingers */}
              <group position={[s * 0.075, -0.37, 0.025]}>
                <mesh scale={[0.09, 0.085, 0.045]}><sphereGeometry args={[1, 28, 20]} />{dark}</mesh>
                {[-2, -1, 0, 1, 2].map((f) => (
                  <group key={f} position={[f * 0.032, -0.075 + Math.abs(f) * 0.008, 0.018]} rotation={[0, 0, f * -0.12]}>
                    <mesh><capsuleGeometry args={[0.014, f === 0 ? 0.09 : 0.065, 5, 10]} />{shell}</mesh>
                    <mesh position={[0, -0.055, 0.002]}><sphereGeometry args={[0.016, 16, 12]} />{edge}</mesh>
                  </group>
                ))}
              </group>
            </group>
          </group>
        </group>
      ))}

      {/* Full articulated lower body: hip shells, thighs, knees, shins and complete feet */}
      {([-1, 1] as const).map((s) => (
        <group key={s} position={[s * 0.18, -0.56, 0]} scale={[1.06, 1.22, 1.04]}>
          <group ref={s === -1 ? leftLeg : rightLeg}>
            <mesh position={[0, 0.015, 0]} scale={[0.145, 0.15, 0.16]}><sphereGeometry args={[1, 36, 24]} />{joint}</mesh>
            <mesh position={[s * 0.035, -0.015, 0.085]} rotation={[0, 0, s * -0.12]} scale={[0.13, 0.16, 0.09]}><sphereGeometry args={[1, 36, 24]} />{shell}</mesh>
            <mesh position={[0, -0.22, 0]}><capsuleGeometry args={[0.105, 0.25, 8, 24]} />{dark}</mesh>
            <mesh position={[0, -0.205, 0.075]} rotation={[0, 0, s * -0.035]} scale={[1.05, 1.08, 0.78]}><capsuleGeometry args={[0.105, 0.245, 8, 24]} />{brightShell}</mesh>
            <mesh position={[0, -0.22, 0.158]} scale={[0.018, 0.19, 0.012]}><boxGeometry args={[1, 1, 1]} />{glow}</mesh>
            <mesh position={[0, -0.43, 0.005]}><sphereGeometry args={[0.105, 32, 24]} />{joint}</mesh>
            <mesh position={[0, -0.43, 0.09]} scale={[0.105, 0.105, 0.055]}><sphereGeometry args={[1, 32, 24]} />{edge}</mesh>
            <mesh position={[0, -0.43, 0.14]} scale={[0.06, 0.012, 0.012]}><sphereGeometry args={[1, 24, 16]} />{glow}</mesh>
            <mesh position={[0, -0.68, -0.005]}><capsuleGeometry args={[0.09, 0.27, 8, 24]} />{dark}</mesh>
            <mesh position={[0, -0.665, 0.065]} rotation={[0.025, 0, s * -0.025]} scale={[1.08, 1.08, 0.78]}><capsuleGeometry args={[0.09, 0.27, 8, 24]} />{shell}</mesh>
            <mesh position={[0, -0.68, 0.139]} scale={[0.018, 0.22, 0.012]}><boxGeometry args={[1, 1, 1]} />{glow}</mesh>
            <mesh position={[0, -0.89, 0.015]}><sphereGeometry args={[0.075, 28, 20]} />{joint}</mesh>
            <mesh position={[0, -0.985, 0.105]} rotation={[0.08, 0, 0]} scale={[0.115, 0.075, 0.22]}><sphereGeometry args={[1, 36, 24]} />{dark}</mesh>
            <mesh position={[0, -0.965, 0.135]} rotation={[0.08, 0, 0]} scale={[0.105, 0.065, 0.19]}><sphereGeometry args={[1, 36, 24]} />{brightShell}</mesh>
            <mesh position={[0, -0.995, 0.28]} scale={[0.09, 0.018, 0.045]}><sphereGeometry args={[1, 24, 16]} />{edge}</mesh>
            <mesh position={[0, -0.987, 0.19]}><boxGeometry args={[0.13, 0.012, 0.018]} />{glow}</mesh>
          </group>
        </group>
      ))}
    </group>
  );
}

export default function LumiRobot3D({ mood = 'idle', compact = false }: { mood?: RobotMood; compact?: boolean }) {
  return (
    <div className={compact ? 'h-20 w-20' : 'h-full w-full'} aria-label="Animated full-body LUMEA master robot" role="img">
      <Canvas camera={{ position: [0, -0.13, compact ? 3.9 : 4.15], fov: compact ? 39 : 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <hemisphereLight args={['#eaf8ff', '#101e32', 1.25]} />
        <ambientLight intensity={0.62} />
        <directionalLight position={[3, 4, 5]} intensity={2.15} />
        <directionalLight position={[-3, 1.5, -2]} intensity={1.35} color="#56caff" />
        <pointLight position={[-1.5, 0.5, 2]} intensity={0.65} color={CYAN} distance={5} />
        <pointLight position={[1.5, -0.5, 1.5]} intensity={0.32} color="#ed35d5" distance={4} />
        <MasterLumea mood={mood} />
      </Canvas>
    </div>
  );
}
