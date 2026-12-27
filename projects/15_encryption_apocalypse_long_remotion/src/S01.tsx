import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {EffectComposer, Bloom} from '@react-three/postprocessing';
import {Item, W, P, cl, eo, eio, lerp, rnd} from './time';
import {C, MONT, MONO, SG, Grain, Vignette, GlitchText, Kicker, pop} from './ui';
const DPR = 0.7;
const fib = (n: number, r: number) => Array.from({length: n}, (_, i) => {const y = 1 - (i / (n - 1)) * 2, rad = Math.sqrt(1 - y * y), th = i * 2.399963; return new THREE.Vector3(Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r);});
const Cam: React.FC<{t: number; t0: number}> = ({t, t0}) => {
	const {camera, gl} = useThree(); if (gl.getPixelRatio() !== DPR) gl.setPixelRatio(DPR);
	const lt = t - t0; const k = eio(cl(lt / 10.5));
	camera.position.set(Math.sin(lt * 0.18) * 1.2, lerp(1.6, 0.9, k), lerp(10.5, 7.2, k));
	camera.lookAt(0, 0.2, 0); return null;
};
export const Globe: React.FC<{t: number; t0: number; red: number}> = ({t, t0, red}) => {
	const pts = useMemo(() => fib(1600, 2.2), []);
	const geo = useMemo(() => new THREE.BufferGeometry().setFromPoints(pts), [pts]);
	const arcs = useMemo(() => Array.from({length: 46}, (_, i) => {
		const a = pts[(rnd(i + 3) * pts.length) | 0], b = pts[(rnd(i + 91) * pts.length) | 0];
		const m = a.clone().add(b).multiplyScalar(0.5); const h = 2.2 + a.distanceTo(b) * 0.55; m.normalize().multiplyScalar(h);
		const c = new THREE.QuadraticBezierCurve3(a, m, b); return {pts: c.getPoints(48), at: rnd(i + 17) * 9.5, dur: 0.9 + rnd(i + 5) * 0.8};
	}), [pts]);
	const lt = t - t0;
	const col = new THREE.Color(C.w).lerp(new THREE.Color(C.r), red * 0.55);
	return (
		<group rotation={[0.25, lt * 0.12, 0]} position={[0, 0.2, 0]} scale={1.12}>
			<points geometry={geo}><pointsMaterial color={col} size={0.028} sizeAttenuation transparent opacity={0.85} toneMapped={false} /></points>
			<mesh><sphereGeometry args={[2.17, 48, 48]} /><meshBasicMaterial color="#05070b" transparent opacity={0.92} /></mesh>
			<mesh><sphereGeometry args={[2.34, 64, 64]} /><meshBasicMaterial color={red > 0.3 ? C.r : C.cy} transparent opacity={0.025 + red * 0.03} side={THREE.BackSide} toneMapped={false} /></mesh>
			{arcs.map((a, i) => {
				const show = i < 14 + red * 32; if (!show) return null;
				const ph = ((lt - a.at * (red > 0 ? 0.5 : 1)) % 3.2 + 3.2) % 3.2; const k = cl(ph / a.dur); const fade = 1 - cl((ph - a.dur) / 0.8);
				if (fade <= 0 || lt < a.at * 0.3) return null;
				const n = Math.max(2, Math.floor(k * a.pts.length)); const g = new THREE.BufferGeometry().setFromPoints(a.pts.slice(0, n));
				const hot = i % 3 === 0 || red > 0.5;
				return (
					<group key={i}>
						<line><primitive object={g} attach="geometry" /><lineBasicMaterial color={hot ? C.r : C.cy} transparent opacity={0.9 * fade} toneMapped={false} /></line>
						<mesh position={a.pts[n - 1]}><sphereGeometry args={[0.035, 8, 8]} /><meshBasicMaterial color={hot ? '#ff6070' : '#9ff8ff'} toneMapped={false} transparent opacity={fade} /></mesh>
						{k >= 1 && <mesh position={a.pts[a.pts.length - 1]} scale={1 + (ph - a.dur) * 2.5}><ringGeometry args={[0.06, 0.085, 24]} /><meshBasicMaterial color={C.r} transparent opacity={fade * 0.9} side={THREE.DoubleSide} toneMapped={false} /></mesh>}
					</group>
				);
			})}
		</group>
	);
};
export const Floor: React.FC<{t: number}> = ({t}) => {
	const g = useMemo(() => {const s: THREE.Vector3[] = []; for (let i = -30; i <= 30; i++) {s.push(new THREE.Vector3(i, 0, -40), new THREE.Vector3(i, 0, 20)); } for (let j = -40; j <= 20; j++) {s.push(new THREE.Vector3(-30, 0, j), new THREE.Vector3(30, 0, j));} return new THREE.BufferGeometry().setFromPoints(s);}, []);
	return <lineSegments geometry={g} position={[0, -2.2, (t * 0.8) % 1]}><lineBasicMaterial color={C.cy} transparent opacity={0.16} toneMapped={false} /></lineSegments>;
};
export const S01: React.FC<{it: Item; t: number; f: number}> = ({it, t, f}) => {
	const lt = t - it.s;
	const tAttack = W('seg_01', 'cyber'), tBanks = W('seg_01', 'banks'), tGov = W('seg_01', 'governments'), tHist = W('seg_01', 'history'), tHil = W('seg_01', 'hil');
	const red = eo(P(t, tAttack - 0.3, 1.2));
	const glitchIn = 1 - P(lt, 0, 0.35);
	const shake = t > tHil - 0.1 && t < tHil + 0.6 ? (1 - P(t, tHil - 0.1, 0.7)) * 10 : 0;
	const sx = (rnd(f) - 0.5) * shake, sy = (rnd(f + 3) - 0.5) * shake;
	const l0 = Math.min(pop(t, it.s + 0.25), 1 - P(t, tAttack - 0.7, 0.4));
	return (
		<AbsoluteFill style={{background: C.bg, transform: `translate(${sx}px,${sy}px)`}}>
			<ThreeCanvas width={1920} height={1080} linear={false} gl={{antialias: true, preserveDrawingBuffer: true}} camera={{fov: 40, near: 0.1, far: 120, position: [0, 1.6, 10]}}>
				<color attach="background" args={[C.bg]} />
				<fog attach="fog" args={[C.bg, 9, 30]} />
				<Cam t={t} t0={it.s} />
				<Globe t={t} t0={it.s} red={red} />
				<Floor t={t} />
				<EffectComposer multisampling={0}><Bloom intensity={1.1} luminanceThreshold={0.35} luminanceSmoothing={0.3} mipmapBlur /></EffectComposer>
			</ThreeCanvas>
			<Vignette k={0.75} />
			{/* line 0 */}
			{l0 > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: l0, transform: `translateY(${(1 - l0) * 20}px)`}}>
				<Kicker style={{opacity: 0.8}}>GLOBAL ALERT • 2026</Kicker>
				<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 84, color: C.w, letterSpacing: 1, marginTop: 14, textShadow: '0 0 40px rgba(0,0,0,.8)'}}>
					{t > tHist - 0.1 ? <>HISTORY MEIN <span style={{color: C.cy}}>PEHLE KABHI NAHI</span></> : <span style={{opacity: 0.0}}>.</span>}
				</div>
			</div>}
			{/* line 1 */}
			{t > tAttack - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: 1 - P(t, it.e - 0.25, 0.25)}}>
				<GlitchText t={t} at={tAttack - 0.2} d={0.5} style={{fontFamily: MONT, fontWeight: 900, fontSize: 120, color: C.r, letterSpacing: 2, textShadow: '0 0 50px rgba(255,42,60,.55)'}}>CYBER ATTACKS</GlitchText>
				<div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 6, color: 'rgba(234,236,239,.75)', marginTop: 6}}>AT A LEVEL NEVER SEEN BEFORE</div>
			</div>}
			{[['BANKS', tBanks, -330], ['GOVERNMENTS', tGov, 330]].map(([s, at, x], i) => {
				const k = pop(t, at as number, 0.35); if (k <= 0) return null; const sh = t > tHil ? (rnd(f + i * 9) - 0.5) * 14 * (1 - P(t, tHil + 0.6, 1.2)) : 0;
				return <div key={i} style={{position: 'absolute', left: 960 + (x as number) - 300, width: 600, whiteSpace: 'nowrap', top: 860, textAlign: 'center', opacity: k * (1 - P(t, it.e - 0.25, 0.25)), transform: `translate(${sh}px, ${(1 - k) * 30}px) rotate(${sh * 0.2}deg)`}}>
					<div style={{display: 'inline-block', padding: '14px 34px', borderRadius: 14, border: `2px solid ${C.r}`, background: 'rgba(255,42,60,.12)', fontFamily: MONT, fontWeight: 800, fontSize: 44, color: C.w, letterSpacing: 3, boxShadow: `0 0 40px rgba(255,42,60,${0.25 + (t > tHil ? 0.3 : 0)})`}}>⚠ {s}</div>
				</div>;
			})}
			{/* HUD counter */}
			<div style={{position: 'absolute', right: 80, top: 70, textAlign: 'right', fontFamily: MONO, color: red > 0.5 ? C.r : C.cy, opacity: pop(t, it.s + 0.6) * (1 - P(t, it.e - 0.25, 0.25))}}>
				<div style={{fontSize: 16, letterSpacing: 4, opacity: 0.7}}>LIVE ATTACK FEED</div>
				<div style={{fontSize: 40, fontWeight: 800}}>{Math.floor(12840 + Math.pow(Math.max(0, lt), 2.2) * 410 + red * 18000).toLocaleString('en-US')}</div>
				<div style={{fontSize: 14, letterSpacing: 3, opacity: 0.6}}>INTRUSIONS / HR • ILLUSTRATIVE</div>
			</div>
			{glitchIn > 0 && <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(255,42,60,${0.35 * glitchIn}), transparent 40%, transparent 60%, rgba(0,240,255,${0.35 * glitchIn}))`, mixBlendMode: 'screen'}} />}
			{glitchIn > 0 && Array.from({length: 6}, (_, i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: rnd(f * 7 + i) * 1080, height: 4 + rnd(i + f) * 30, background: i % 2 ? C.cy : C.r, opacity: 0.35 * glitchIn, transform: `translateX(${(rnd(i * 3 + f) - 0.5) * 200}px)`}} />)}
			<Grain f={f} />
		</AbsoluteFill>
	);
};
