import React, {useMemo, useState, useEffect} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {useCurrentFrame, delayRender, continueRender} from 'remotion';
import {EffectComposer, Bloom, ChromaticAberration, Vignette, Noise} from '@react-three/postprocessing';
import {BlendFunction} from 'postprocessing';
import {T, P, cl, eo, eio, lerp, rnd, amp, sp, SCENES} from './time';
import {fontsReady, digitsTex, qrTex, labelTex, monoTex, glowTex, steamTex, hoodTex, gridTex} from './tex';

const CY = new THREE.Color('#00F0FF'), AU = new THREE.Color('#FFB800'), RD = new THREE.Color('#FF2A3C'), EM = new THREE.Color('#16C784'), WH = new THREE.Color('#EAECEF');
export const impacts = () => [T.open, T.hacker, T.pause1 + 0.02, T.d600, T.lock, T.lakhon + 0.5, T.future, T.tod, T.nsa, T.harvest, T.ten, T.khol, T.badal, T.wahi, T.pq];
export const impactK = (t: number) => { let k = 0; for (const x of impacts()) { const d = t - x; if (d >= 0 && d < 0.6) k = Math.max(k, Math.exp(-d * 8)); } return k; };
const vis = (t: number, a: number, b: number, m = 0.4) => t > a - m && t < b + m;

// ---------------- textures (built after fonts load) ----------------
type TX = ReturnType<typeof buildTex>;
const buildTex = () => ({
	qr: qrTex(), dP: digitsTex(1, '#FFB800'), dQ: digitsTex(2, '#FFB800'), dN: digitsTex(3, '#00F0FF', 60, 24), dR: digitsTex(4, '#FF2A3C'),
	P: labelTex('P', '#FFB800', 256, 256, 200), Q: labelTex('Q', '#FFB800', 256, 256, 200), N: labelTex('N', '#00F0FF', 256, 256, 200),
	secret: monoTex('SECRET KEY', '#FFB800', 1024, 160, 74), d600: monoTex('600-DIGIT KEY', '#00F0FF', 1024, 160, 74), d300: monoTex('300-DIGIT PRIME', '#FFB800', 1024, 160, 66),
	rupee: labelTex('₹20', '#FFB800', 512, 256, 150), glowC: glowTex('#00F0FF'), glowA: glowTex('#FFB800'), glowR: glowTex('#FF2A3C'), glowW: glowTex('#ffffff'), glowG: glowTex('#16C784'),
	steam: steamTex(), hood: hoodTex(), gridC: gridTex('#00F0FF'), gridR: gridTex('#FF2A3C'), gridS: gridTex('#9aa3b2'),
	def: labelTex('DEFENCE FILES', '#EAECEF', 1024, 256, 96), bank: labelTex('BANK RECORDS', '#EAECEF', 1024, 256, 96), priv: labelTex('PRIVATE DATA', '#EAECEF', 1024, 256, 96),
	enc: monoTex('ENCRYPTED / LOCKED', '#EAECEF', 1024, 160, 70), exp: monoTex('DECRYPTED // EXPOSED', '#FF2A3C', 1024, 160, 66),
});
const useTex = () => {
	const [tx, setTx] = useState<TX | null>(null);
	const [h] = useState(() => delayRender('tex'));
	useEffect(() => { fontsReady().then(() => { setTx(buildTex()); continueRender(h); }); }, []);
	return tx;
};

// ---------------- generic bits ----------------
const Glow: React.FC<{map: THREE.Texture; pos: [number, number, number]; s: number; o?: number}> = ({map, pos, s, o = 1}) => (
	<sprite position={pos} scale={[s, s, 1]}><spriteMaterial map={map} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} /></sprite>
);
const Bokeh: React.FC<{t: number; tx: TX; col?: 'C' | 'A' | 'R' | 'G'; n?: number; spread?: number; z?: number}> = ({t, tx, col = 'C', n = 40, spread = 14, z = 0}) => {
	const m = (tx as any)['glow' + col];
	return <group>{Array.from({length: n}).map((_, i) => {
		const x = (rnd(i) - 0.5) * spread, y = ((rnd(i + 3) - 0.5) * spread * 1.6 + t * (0.15 + rnd(i) * 0.3)) % (spread * 0.8), zz = z - rnd(i + 7) * spread;
		return <Glow key={i} map={m} pos={[x, y, zz]} s={0.15 + rnd(i + 9) * 0.6} o={0.25 + 0.35 * Math.abs(Math.sin(t * (0.6 + rnd(i)) + i))} />;
	})}</group>;
};
const Lock3D: React.FC<{col: THREE.Color; open?: number; emissive?: number}> = ({col, open = 0, emissive = 0.6}) => (
	<group>
		<mesh position={[0, -0.18, 0]}><boxGeometry args={[0.62, 0.5, 0.22]} /><meshStandardMaterial color="#14161b" metalness={0.9} roughness={0.25} emissive={col} emissiveIntensity={emissive * 0.25} /></mesh>
		<mesh position={[0, -0.18, 0.115]}><planeGeometry args={[0.5, 0.38]} /><meshBasicMaterial color={col} transparent opacity={0.35} /></mesh>
		<mesh position={[open * 0.18, 0.1 + open * 0.15, 0]} rotation={[0, open * 0.8, 0]}><torusGeometry args={[0.2, 0.05, 12, 32, Math.PI]} /><meshStandardMaterial color={col} metalness={1} roughness={0.15} emissive={col} emissiveIntensity={emissive} /></mesh>
	</group>
);
const Ring: React.FC<{r: number; col: THREE.Color; w?: number; o?: number; rot?: [number, number, number]; pos?: [number, number, number]}> = ({r, col, w = 0.015, o = 1, rot = [Math.PI / 2, 0, 0], pos = [0, 0, 0]}) => (
	<mesh rotation={rot} position={pos}><torusGeometry args={[r, w, 8, 160]} /><meshBasicMaterial color={col} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>
);
const DigitRing: React.FC<{tex: THREE.Texture; r: number; h: number; t: number; speed: number; o?: number; pos?: [number, number, number]; tilt?: number}> = ({tex, r, h, t, speed, o = 0.6, pos = [0, 0, 0], tilt = 0}) => {
	const m = useMemo(() => { const c = tex.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(3, 0.15); c.needsUpdate = true; return c; }, [tex]);
	m.offset.x = t * speed;
	return <mesh position={pos} rotation={[tilt, t * speed * 2, 0]}><cylinderGeometry args={[r, r, h, 96, 1, true]} /><meshBasicMaterial map={m} transparent opacity={o} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>;
};

// ---------------- SCENE 1: chai + phone + QR plunge + tunnel ----------------
const chaiProfile = (() => { const p: THREE.Vector2[] = []; for (let i = 0; i <= 20; i++) { const y = i / 20; p.push(new THREE.Vector2(0.32 + y * 0.12 + 0.012 * Math.sin(y * 60), y * 1.0)); } return p; })();
const teaProfile = (() => { const p: THREE.Vector2[] = [new THREE.Vector2(0, 0.03)]; for (let i = 0; i <= 10; i++) { const y = i / 10 * 0.68; p.push(new THREE.Vector2(0.30 + y * 0.12, 0.03 + y)); } p.push(new THREE.Vector2(0, 0.71)); return p; })();
const Chai: React.FC<{t: number; tx: TX}> = ({t, tx}) => (
	<group position={[-0.95, -1.15, 0.4]} scale={1.15}>
		<mesh><latheGeometry args={[chaiProfile, 48]} /><meshPhysicalMaterial color="#d8e6f0" transparent opacity={0.22} roughness={0.05} metalness={0.1} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} /></mesh>
		<mesh><latheGeometry args={[teaProfile, 48]} /><meshStandardMaterial color="#9a5418" emissive="#c46a12" emissiveIntensity={0.55} roughness={0.35} /></mesh>
		<mesh position={[0, 0.71, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.38, 40]} /><meshStandardMaterial color="#c88a4a" emissive="#ffb35c" emissiveIntensity={0.35} roughness={0.6} /></mesh>
		<Ring r={0.445} col={AU} w={0.006} o={0.7} pos={[0, 1.0, 0]} />
		{[0, 1, 2].map((k) => { const ph = ((t * 0.35 + k / 3) % 1); return (
			<sprite key={k} position={[Math.sin(t + k * 2) * 0.08, 1.0 + ph * 1.5, 0]} scale={[0.7 + ph * 0.6, 1.4, 1]}><spriteMaterial map={tx.steam} transparent opacity={(1 - ph) * Math.min(1, ph * 4) * 0.45} depthWrite={false} /></sprite>); })}
		<Glow map={tx.glowA} pos={[0, 0.4, 0]} s={2.2} o={0.35} />
	</group>
);
const Phone: React.FC<{t: number; tx: TX}> = ({t, tx}) => {
	const scan = (t * 0.9) % 1;
	return (
		<group position={[0.75, 0.35, 0]} rotation={[-0.18, -0.42, 0.08]}>
			<mesh><boxGeometry args={[1.36, 2.7, 0.1]} /><meshStandardMaterial color="#1a1d24" metalness={0.9} roughness={0.25} /></mesh>
			<lineSegments><edgesGeometry args={[new THREE.BoxGeometry(1.37, 2.71, 0.11)]} /><lineBasicMaterial color="#9fdcff" toneMapped={false} /></lineSegments>
			<mesh position={[0, 0, 0.052]}><planeGeometry args={[1.26, 2.6]} /><meshBasicMaterial color="#05070a" /></mesh>
			<mesh position={[0, 0.15, 0.056]}><planeGeometry args={[1.02, 1.02]} /><meshBasicMaterial map={tx.qr} toneMapped={false} /></mesh>
			<mesh position={[0, 0.15 + 0.5 - scan * 1.0, 0.06]}><planeGeometry args={[1.1, 0.03]} /><meshBasicMaterial color={CY} transparent opacity={0.9} toneMapped={false} /></mesh>
			<mesh position={[0, -0.85, 0.056]}><planeGeometry args={[0.9, 0.45]} /><meshBasicMaterial map={tx.rupee} transparent toneMapped={false} /></mesh>
			<DigitRing tex={tx.dN} r={1.15} h={0.12} t={t} speed={0.08} o={0.75} pos={[0, 0.15, 0]} tilt={1.25} />
			<Ring r={1.25} col={CY} o={0.5} rot={[1.25, 0, t * 0.4]} pos={[0, 0.15, 0]} />
			<Glow map={tx.glowC} pos={[0, 0.15, 0.1]} s={3.2} o={0.35 + 0.25 * amp(t)} />
		</group>
	);
};
const Floor: React.FC<{tx: TX; col?: 'gridC' | 'gridR' | 'gridS'; y?: number; o?: number}> = ({tx, col = 'gridS', y = -1.2, o = 0.35}) => {
	const m = useMemo(() => { const c = (tx as any)[col].clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(12, 12); c.needsUpdate = true; return c; }, [tx, col]);
	return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, -6]}><planeGeometry args={[40, 40]} /><meshBasicMaterial map={m} transparent opacity={o} depthWrite={false} /></mesh>;
};
const Tunnel: React.FC<{t: number; tx: TX; t0: number}> = ({t, tx, t0}) => {
	const lt = t - t0;
	const red = eo(P(t, T.pause1, 0.5));
	const col = CY.clone().lerp(RD, red);
	const wall = useMemo(() => { const c = tx.gridC.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(10, 30); c.needsUpdate = true; return c; }, [tx]);
	wall.offset.y = -lt * 1.6;
	const speed = lerp(26, 6, P(t, T.pause1, 0.4));
	const hk = P(t, T.hacker - 0.3, 0.5);
	const zap = P(t, T.hacker + 0.25, 0.5);
	return (
		<group>
			<mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -40]}><cylinderGeometry args={[3.2, 3.2, 120, 48, 1, true]} /><meshBasicMaterial map={wall} color={col} transparent opacity={0.55} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>
			{Array.from({length: 150}).map((_, i) => {
				const a = rnd(i) * Math.PI * 2, r = 2.2 + rnd(i + 1) * 0.9, z = -((rnd(i + 2) * 90 + lt * speed * (0.7 + rnd(i) * 0.6)) % 90) + 4;
				return <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r, z]}><boxGeometry args={[0.025, 0.025, 1.6 + rnd(i + 5) * 2.5]} /><meshBasicMaterial color={i % 4 ? col : WH} toneMapped={false} /></mesh>;
			})}
			{Array.from({length: 14}).map((_, i) => {
				const z = -((rnd(i + 40) * 58 + lt * speed * 0.55) % 58) - 2.5, x = (rnd(i + 41) - 0.5) * 2.6, y = (rnd(i + 42) - 0.5) * 2.6;
				return <group key={i} position={[x, y, z]} rotation={[lt * 2 + i, lt * 1.3 + i, 0]}>
					<mesh><boxGeometry args={[0.32, 0.32, 0.32]} /><meshStandardMaterial color="#1a1406" emissive={AU} emissiveIntensity={1.4} metalness={0.8} roughness={0.3} /></mesh>
					<mesh><boxGeometry args={[0.34, 0.34, 0.34]} /><meshBasicMaterial color={AU} wireframe toneMapped={false} /></mesh>
				</group>;
			})}
			{/* hacker silhouette + red radar grid + energy barrier */}
			{hk > 0 && (
				<group position={[1.15, -0.2, -7]} scale={lerp(0.4, 1, eo(hk))}>
					<mesh position={[0, 0, -0.3]}><planeGeometry args={[3.4, 3.4]} /><meshBasicMaterial map={tx.gridR} transparent opacity={0.45 * hk * (0.6 + 0.4 * Math.sin(t * 30))} toneMapped={false} /></mesh>
					<mesh><planeGeometry args={[1.5, 1.9]} /><meshBasicMaterial map={tx.hood} transparent opacity={hk} toneMapped={false} /></mesh>
					<Glow map={tx.glowR} pos={[0, 0, 0.1]} s={3.5} o={0.5 * hk} />
				</group>
			)}
			{zap > 0 && zap < 1 && (
				<group position={[0.2, -0.1, -5.6]}>
					<mesh scale={0.7 + zap * 0.4}><icosahedronGeometry args={[0.7, 1]} /><meshBasicMaterial color={CY} wireframe transparent opacity={1 - zap} toneMapped={false} /></mesh>
					{Array.from({length: 24}).map((_, i) => { const d = new THREE.Vector3(rnd(i) - 0.5, rnd(i + 1) - 0.5, rnd(i + 2) - 0.5).normalize().multiplyScalar(zap * 2.2); return <mesh key={i} position={d}><sphereGeometry args={[0.03, 6, 6]} /><meshBasicMaterial color={i % 2 ? CY : WH} toneMapped={false} /></mesh>; })}
					<Glow map={tx.glowC} pos={[0, 0, 0]} s={4 * (1 - zap)} o={1} />
				</group>
			)}
			<Glow map={red > 0.5 ? tx.glowR : tx.glowC} pos={[0, 0, -30]} s={14} o={0.8} />
		</group>
	);
};

// ---------------- SCENE 2: vault core + P x Q = N ----------------
const VaultCore: React.FC<{t: number; tx: TX; red?: number}> = ({t, tx, red = 0}) => {
	const gold = AU.clone().lerp(RD, red);
	return (
		<group position={[0, -2.1, 0]}>
			{[0, 1, 2].map((k) => (
				<group key={k} position={[0, k * 0.22, 0]} rotation={[0, t * (k % 2 ? -0.4 : 0.3), 0]}>
					<mesh><cylinderGeometry args={[2.2 - k * 0.35, 2.3 - k * 0.35, 0.18, 64]} /><meshStandardMaterial color="#1b1e24" metalness={1} roughness={0.22} /></mesh>
					<mesh position={[0, 0.095, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[2.0 - k * 0.35, 2.15 - k * 0.35, 64, 1, 0, Math.PI * 1.6]} /><meshBasicMaterial color={gold} toneMapped={false} /></mesh>
				</group>
			))}
			<Ring r={2.6} col={gold} o={0.6} />
			<Ring r={3.1} col={CY} o={0.25} w={0.01} />
			<Glow map={red > 0.5 ? tx.glowR : tx.glowA} pos={[0, 0.6, 0]} s={6} o={0.35 + 0.3 * amp(t)} />
		</group>
	);
};
const Crystal: React.FC<{t: number; tx: TX; s: number; col?: THREE.Color; shards?: number}> = ({t, tx, s, col = CY, shards = 0}) => {
	if (s <= 0.001) return null;
	if (shards > 0) {
		const sl = shards;
		return <group>{Array.from({length: 46}).map((_, i) => {
			const d = new THREE.Vector3(rnd(i) - 0.5, (rnd(i + 1) - 0.5) * 1.6, rnd(i + 2) - 0.5).normalize();
			const p = d.clone().multiplyScalar(0.3 + sl * (1.5 + rnd(i + 4) * 2.5)); p.y -= sl * sl * 1.2;
			return <mesh key={i} position={p} rotation={[sl * 4 * rnd(i + 5), sl * 5 * rnd(i + 6), i]} scale={0.18 + rnd(i + 7) * 0.22}>
				<tetrahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#9ff8ff" emissive={col} emissiveIntensity={1.6 * (1 - sl * 0.6)} metalness={0.6} roughness={0.1} transparent opacity={1 - sl * 0.5} /></mesh>;
		})}<Glow map={tx.glowC} pos={[0, 0, 0]} s={6 * (1 - sl)} o={1} /></group>;
	}
	return (
		<group scale={[s * 0.9, s * 1.6, s * 0.9]} rotation={[0, t * 0.6, 0]}>
			<mesh><octahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#0b3940" emissive={col} emissiveIntensity={0.45 + amp(t) * 0.4} metalness={0.7} roughness={0.08} transparent opacity={0.9} /></mesh>
			<mesh scale={1.02}><octahedronGeometry args={[1, 0]} /><meshBasicMaterial color={col.clone().lerp(WH, 0.4)} wireframe toneMapped={false} /></mesh>
			<mesh scale={0.6}><octahedronGeometry args={[1, 1]} /><meshBasicMaterial color={WH} wireframe transparent opacity={0.4} toneMapped={false} /></mesh>
		</group>
	);
};
const KeySlab: React.FC<{t: number; tx: TX; side: number; pos: THREE.Vector3; o: number}> = ({t, tx, side, pos, o}) => {
	const m = useMemo(() => { const c = (side < 0 ? tx.dP : tx.dQ).clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(1, 0.5); c.needsUpdate = true; return c; }, [tx, side]);
	m.offset.y = t * 0.12 * side;
	return (
		<group position={pos} rotation={[0, -side * 0.35 + Math.sin(t) * 0.05, 0]}>
			<mesh><boxGeometry args={[1.05, 2.6, 0.14]} /><meshPhysicalMaterial color="#2a2412" transparent opacity={0.35 * o} roughness={0.35} metalness={0.2} clearcoat={1} depthWrite={false} /></mesh>
			<mesh position={[0, 0, 0.08]}><planeGeometry args={[0.95, 2.5]} /><meshBasicMaterial map={m} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>
			<mesh position={[0, 0, 0.075]}><planeGeometry args={[1.05, 2.6]} /><meshBasicMaterial color={AU} wireframe transparent opacity={0.5 * o} toneMapped={false} /></mesh>
			<sprite position={[0, 1.7, 0.1]} scale={[0.8, 0.8, 1]}><spriteMaterial map={side < 0 ? tx.P : tx.Q} transparent opacity={o} toneMapped={false} /></sprite>
			<sprite position={[0, -1.6, 0.1]} scale={[1.4, 0.22, 1]}><spriteMaterial map={tx.secret} transparent opacity={o} toneMapped={false} /></sprite>
			<Glow map={tx.glowA} pos={[0, 0, 0]} s={3.5} o={0.3 * o} />
		</group>
	);
};
const Globe: React.FC<{t: number; tx: TX; r: number; col: THREE.Color; o?: number; shield?: number; wave?: number}> = ({t, tx, r, col, o = 1, shield = 0, wave = -1}) => {
	const pts = useMemo(() => { const g = new THREE.BufferGeometry(); const N = 1600, a: number[] = []; for (let i = 0; i < N; i++) { const y = 1 - (i / (N - 1)) * 2, rr = Math.sqrt(1 - y * y), th = i * 2.39996; a.push(Math.cos(th) * rr, y, Math.sin(th) * rr); } g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); return g; }, []);
	const lat = useMemo(() => new THREE.IcosahedronGeometry(1.08, 3), []);
	const latCol = useMemo(() => { const g = new THREE.WireframeGeometry(lat); const pos = g.getAttribute('position'); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(pos.count * 3), 3)); return g; }, [lat]);
	if (shield > 0) {
		const pos = latCol.getAttribute('position'), c = latCol.getAttribute('color') as THREE.BufferAttribute;
		for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); const k = cl((wave * 2.6 - 1.3 - y) * 3); const cc = RD.clone().lerp(EM.clone().lerp(CY, 0.25), k); c.setXYZ(i, cc.r, cc.g, cc.b); }
		c.needsUpdate = true;
	}
	return (
		<group scale={r} rotation={[0.35, t * 0.25, 0]}>
			<points geometry={pts}><pointsMaterial color={col} size={0.03} transparent opacity={0.85 * o} toneMapped={false} /></points>
			<mesh><sphereGeometry args={[0.985, 48, 48]} /><meshBasicMaterial color="#05070a" transparent opacity={0.85 * o} /></mesh>
			<mesh><sphereGeometry args={[1.0, 24, 16]} /><meshBasicMaterial color={col} wireframe transparent opacity={0.12 * o} toneMapped={false} /></mesh>
			{shield > 0 && <lineSegments geometry={latCol}><lineBasicMaterial vertexColors transparent opacity={shield} toneMapped={false} /></lineSegments>}
		</group>
	);
};
const Padlocks: React.FC<{t: number; t0: number; target: THREE.Vector3; n?: number}> = ({t, t0, target, n = 70}) => {
	const lt = t - t0; if (lt < 0) return null;
	return <group>{Array.from({length: n}).map((_, i) => {
		const dl = rnd(i) * 1.0, q = eio(cl((lt - dl) / 1.4)); if (lt - dl < 0) return null;
		const th = rnd(i + 1) * Math.PI * 2, ph = Math.acos(2 * rnd(i + 2) - 1);
		const end = new THREE.Vector3(Math.sin(ph) * Math.cos(th + t * 0.25), Math.cos(ph), Math.sin(ph) * Math.sin(th + t * 0.25)).multiplyScalar(2.65).add(target);
		const mid = new THREE.Vector3((rnd(i + 3) - 0.5) * 6, 1 + rnd(i + 4) * 3, 2);
		const p = new THREE.Vector3().lerpVectors(new THREE.Vector3(0, 0, 0), mid, Math.min(1, q * 2)).lerp(end, Math.max(0, q * 2 - 1));
		return <group key={i} position={p} scale={0.32} rotation={[0, t + i, 0]}><Lock3D col={CY} /></group>;
	})}</group>;
};

// ---------------- SCENE 3: quantum chandelier ----------------
const Chandelier: React.FC<{t: number; tx: TX; glow: number}> = ({t, tx, glow}) => (
	<group rotation={[0, t * 0.35, 0]}>
		{[0, 1, 2, 3].map((k) => (
			<group key={k} position={[0, -k * 0.75, 0]}>
				<mesh><cylinderGeometry args={[1.25 - k * 0.22, 1.25 - k * 0.22, 0.08, 64]} /><meshStandardMaterial color="#c9952b" metalness={1} roughness={0.18} emissive={AU} emissiveIntensity={0.15 + glow * 0.3} /></mesh>
				{Array.from({length: 10}).map((_, j) => { const a = j / 10 * Math.PI * 2; const r = 1.0 - k * 0.2; return (
					<mesh key={j} position={[Math.cos(a) * r, -0.37, Math.sin(a) * r]}><cylinderGeometry args={[0.025, 0.025, 0.75, 8]} /><meshStandardMaterial color="#e8c05a" metalness={1} roughness={0.2} /></mesh>); })}
				<mesh position={[0, -0.37, 0]}><torusGeometry args={[0.55 - k * 0.1, 0.03, 8, 48]} /><meshStandardMaterial color="#b87333" metalness={1} roughness={0.25} /></mesh>
			</group>
		))}
		<mesh position={[0, -2.6, 0]}><cylinderGeometry args={[0.18, 0.05, 0.5, 24]} /><meshStandardMaterial color="#e8c05a" metalness={1} roughness={0.15} emissive={CY} emissiveIntensity={glow * 1.5} /></mesh>
		{[0, 1, 2].map((k) => <Ring key={k} r={1.7 + k * 0.25} col={CY} w={0.012} o={0.65} rot={[Math.PI / 2 + Math.sin(t * 0.8 + k) * 0.6, k * 1.1, t * (0.5 + k * 0.2)]} pos={[0, -1.2, 0]} />)}
		<mesh position={[0, -1.2, 0]}><sphereGeometry args={[2.2, 24, 16]} /><meshBasicMaterial color={CY} wireframe transparent opacity={0.08} toneMapped={false} /></mesh>
		<Glow map={tx.glowC} pos={[0, -1.4, 0]} s={6} o={0.25 + glow * 0.45} />
	</group>
);
const LightCone: React.FC<{pos: [number, number, number]; col: THREE.Color; h: number; r: number; o: number; rot?: [number, number, number]}> = ({pos, col, h, r, o, rot = [0, 0, 0]}) => (
	<mesh position={pos} rotation={rot}><coneGeometry args={[r, h, 48, 1, true]} /><meshBasicMaterial color={col} transparent opacity={o} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>
);

// ---------------- SCENE 4/5: harvest vault ----------------
const DataCube: React.FC<{tx: TX; label: THREE.Texture; red: number; pos: THREE.Vector3; rot: number; s?: number}> = ({tx, label, red, pos, rot, s = 1}) => {
	const col = WH.clone().lerp(RD, red);
	return (
		<group position={pos} rotation={[0.3, rot, 0]} scale={s}>
			<mesh><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color={red > 0.5 ? '#2a0608' : '#15171c'} metalness={0.8} roughness={0.25} emissive={col} emissiveIntensity={0.12 + red * 0.6} /></mesh>
			<mesh scale={1.02}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color={col} wireframe toneMapped={false} /></mesh>
			<sprite position={[0, 0.95, 0]} scale={[1.5, 0.38, 1]}><spriteMaterial map={label} transparent toneMapped={false} /></sprite>
			<group position={[0, 0.05, 0.52]} scale={0.6}><Lock3D col={red > 0.5 ? RD : WH} open={red} emissive={0.8} /></group>
		</group>
	);
};
const HarvestVault: React.FC<{t: number; tx: TX}> = ({t, tx}) => {
	const open = eo(P(t, T.khol - 0.1, 0.5));
	const red = P(t, T.khol, 0.3);
	const cubes = [[tx.def, T.defence], [tx.bank, T.banking], [tx.priv, T.sensitive]] as [THREE.Texture, number][];
	return (
		<group>
			{/* obsidian vault */}
			<group position={[0, -1.7, -1]}>
				<mesh><boxGeometry args={[3.6, 2.6, 2.4]} /><meshStandardMaterial color="#08080b" metalness={0.5} roughness={0.55} /></mesh>
				<mesh scale={1.005}><boxGeometry args={[3.6, 2.6, 2.4]} /><meshBasicMaterial color={red > 0 ? RD : WH} wireframe transparent opacity={0.6} toneMapped={false} /></mesh>
				{[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.9 + sd * open * 0.9, 0, 1.22 + open * 0.4]} rotation={[0, sd * open * 1.2, 0]}><boxGeometry args={[1.78, 2.5, 0.08]} /><meshStandardMaterial color="#0c0d11" metalness={0.6} roughness={0.4} emissive={red > 0 ? RD : CY} emissiveIntensity={0.04} /></mesh>)}
				<sprite position={[0, 0.2, 1.3]} scale={[3.0, 0.47, 1]}><spriteMaterial map={red > 0.3 ? tx.exp : tx.enc} transparent toneMapped={false} /></sprite>
				{open > 0 && <Glow map={tx.glowC} pos={[0, 0, 1.3]} s={7 * open} o={0.9} />}
			</group>
			{cubes.map(([lab, at], i) => {
				const app = sp(t, at - 0.1, {damping: 15, stiffness: 120}); if (app <= 0) return null;
				const suck = eio(P(t, T.chura, 1.2));
				const home = new THREE.Vector3((i - 1) * 1.4, 1.0 + (i % 2) * 0.35, 0.4);
				const inV = new THREE.Vector3((i - 1) * 0.9, -1.7, -1);
				const out = new THREE.Vector3((i - 1) * 1.35, 0.6 + (i % 2) * 0.5, 0.6);
				let p = home.clone().lerp(inV, suck);
				if (t > T.khol) p = inV.clone().lerp(out, eo(P(t, T.khol, 0.7)));
				const sc = (t > T.khol ? 1 : lerp(1, 0.55, suck)) * app * 0.85;
				return <group key={i}>
					<DataCube tx={tx} label={lab} red={red} pos={p} rot={t * 0.7 + i} s={sc} />
					{t < T.chura + 1.2 && t > at && <LightCone pos={[home.x * 0.5 + inV.x * 0.5, (home.y + inV.y) / 2, -0.5]} col={RD} h={4.2} r={0.75} o={0.22 * (1 - suck * 0.5)} rot={[0, 0, (i - 1) * -0.35]} />}
				</group>;
			})}
		</group>
	);
};
const Warp: React.FC<{t: number; k: number; col: THREE.Color}> = ({t, k, col}) => {
	if (k <= 0.01) return null;
	return <group>{Array.from({length: 120}).map((_, i) => {
		const a = rnd(i) * Math.PI * 2, r = 1.2 + rnd(i + 1) * 5, z = -((rnd(i + 2) * 40 + t * 60) % 40) + 4;
		return <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r, z]}><boxGeometry args={[0.02, 0.02, 3 + 5 * k]} /><meshBasicMaterial color={i % 3 ? col : WH} transparent opacity={k} toneMapped={false} /></mesh>;
	})}</group>;
};
const Helix: React.FC<{t: number; tx: TX}> = ({t, tx}) => (
	<group rotation={[0.2, t * 0.6, 0.5]} position={[0, 0, -7]}>
		{Array.from({length: 44}).map((_, i) => { const y = (i - 22) * 0.22, a = i * 0.45; return (
			<group key={i} position={[0, y, 0]} rotation={[0, a, 0]}>
				<mesh position={[1.1, 0, 0]}><sphereGeometry args={[0.07, 12, 12]} /><meshBasicMaterial color={RD} transparent opacity={0.55} toneMapped={false} /></mesh>
				<mesh position={[-1.1, 0, 0]}><sphereGeometry args={[0.07, 12, 12]} /><meshBasicMaterial color={WH} transparent opacity={0.4} toneMapped={false} /></mesh>
				<mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.015, 0.015, 2.2, 6]} /><meshBasicMaterial color={RD} transparent opacity={0.45} toneMapped={false} /></mesh>
			</group>); })}
		<Glow map={tx.glowR} pos={[0, 0, 0]} s={8} o={0.3} />
	</group>
);

// ---------------- camera rig ----------------
type Cam = {p: THREE.Vector3; l: THREE.Vector3; fov: number};
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const camAt = (t: number): Cam => {
	const drift = V(Math.sin(t * 0.37) * 0.12, Math.sin(t * 0.29) * 0.08, 0);
	const sh = impactK(t); const shake = V((rnd(Math.floor(t * 60)) - 0.5) * 0.12 * sh, (rnd(Math.floor(t * 60) + 1) - 0.5) * 0.12 * sh, 0);
	let c: Cam;
	if (t < T.open + 0.25) {
		// chai + phone, then plunge into QR (QR world pos ~ phone pos)
		const qr = V(0.75, 0.5, 0.1);
		const base = V(lerp(-0.6, 0.2, eio(P(t, 0, T.open - 0.6))), lerp(0.6, 0.35, P(t, 0, 3)), lerp(7.2, 5.8, eio(P(t, 0, T.open - 0.6))));
		const dive = eio(P(t, T.open - 0.55, 0.8));
		c = {p: base.clone().lerp(V(qr.x + 0.12, qr.y, qr.z + 0.25), dive), l: V(lerp(0, qr.x, dive), lerp(0.1, qr.y, dive), lerp(0, qr.z - 1, dive)), fov: lerp(42, 30, dive)};
	} else if (t < T.s1end) {
		const roll = Math.sin(t * 1.3) * 0.08;
		c = {p: V(Math.sin(t * 0.9) * 0.3, Math.cos(t * 0.7) * 0.25, 2), l: V(roll, 0, -10), fov: lerp(80, 58, eo(P(t, T.open + 0.25, 0.8)))};
	} else if (t < T.s2end) {
		// vault: arrive -> P/Q orbit -> N -> pull back for globe -> push to ₹20 box -> hacker red closeup
		const arr = eo(P(t, T.s1end, 0.9));
		let p = V(0, 2.2, lerp(18, 11, arr)), l = V(0, 0.5, 0), fov = 40;
		const orb = Math.sin((t - T.simple) * 0.35) * 0.5;
		p = V(Math.sin(orb) * 11, 2.2, Math.cos(orb) * 11 + (1 - arr) * 7);
		const pull = eio(P(t, T.duniya - 0.2, 1.2)), push = eio(P(t, T.phone - 0.3, 1.0)), hk = eio(P(t, T.taala - 0.2, 1.0));
		p.lerp(V(1.5, 3.2, 15), pull); l.lerp(V(0, 2.2, -6), pull);
		p.lerp(V(1.6, 2.2, 12.5), push); l.lerp(V(2.6, 0.4, 2.0), push);
		p.lerp(V(-2.4, 1.6, 10.5), hk); l.lerp(V(0, 0.9, 0), hk);
		c = {p, l, fov};
	} else if (t < T.nsaLine - 0.1) {
		const desc = eio(P(t, T.future - 0.2, 1.6));
		const p = V(Math.sin(t * 0.25) * 1.5, lerp(0.8, 1.6, desc), lerp(9.5, 11.5, desc));
		const l = V(0, lerp(0.4, 2.0, desc), 0);
		if (t > T.tod) { const sl = P(t, T.tod, 2.5); p.lerp(V(2.8, 0.5, 5.4), eo(sl) * 0.6); }
		if (t > T.bologe) { const o = (t - T.bologe) * 0.3; p.set(Math.sin(o) * 10, 2.4, Math.cos(o) * 10); l.set(0, 2.4, 0); }
		c = {p, l, fov: 42};
	} else if (t < T.matlab - 0.1) {
		c = {p: V(Math.sin(t * 0.2) * 1.0, 0.3, 6), l: V(0, 0, 0), fov: 45};
	} else if (t < T.s3end) {
		const arr = eo(P(t, T.matlab - 0.1, 0.9));
		const p = V(lerp(-2, 0.6, arr) + Math.sin(t * 0.3) * 0.5, lerp(3.5, 1.2, arr), lerp(15, 10.5, arr));
		const l = V(0, 0.2, 0);
		const w = eio(P(t, T.ten - 0.1, 1.2)); p.z -= w * 1.2;
		c = {p, l, fov: lerp(44, 60, Math.sin(Math.PI * P(t, T.ten - 0.1, 1.6)))};
	} else if (t < T.pause2) {
		c = {p: V(Math.sin(t * 0.3) * 0.6, 0, 6), l: V(0, 0, -2), fov: 45};
	} else {
		const back = eio(P(t, T.isliye, 3.2));
		c = {p: V(Math.sin(t * 0.15) * 1.2, 0.6, lerp(6.2, 9.8, back)), l: V(0, lerp(-0.4, 0.8, back), 0), fov: 42};
	}
	// generic scene-arrival fly-in (camera comes from far along its view axis)
	for (const [, a] of SCENES.slice(1)) { const q = P(t, a, 0.5); if (q > 0 && q < 1) { const dir = c.p.clone().sub(c.l).normalize(); c.p.add(dir.multiplyScalar((1 - eo(q)) * 7)); } }
	c.p.add(drift).add(shake);
	return c;
};
const Rig: React.FC<{t: number}> = ({t}) => {
	const {camera, gl} = useThree();
	if (gl.getPixelRatio() !== 0.62) gl.setPixelRatio(0.62);
	const c = camAt(t);
	camera.position.copy(c.p); camera.lookAt(c.l);
	(camera as THREE.PerspectiveCamera).fov = c.fov; (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
	return null;
};

// ---------------- world ----------------
export const World: React.FC<{vfx?: boolean}> = () => {
	const f = useCurrentFrame(); const t = f / 30;
	const tx = useTex();
	const ik = impactK(t);
	const ca = useMemo(() => new THREE.Vector2(0, 0), []);
	const glitch = Math.max(ik * 0.006, (t > T.pause1 && t < T.pause1 + 0.4) ? 0.014 : 0, (t > T.tod && t < T.tod + 0.3) ? 0.012 : 0);
	ca.set(glitch * (rnd(f) > 0.5 ? 1 : -1), glitch * 0.4);
	if (!tx) return null;
	const sc = SCENES.find(([, a, b]) => t >= a && t < b)?.[0] || 'final';
	const red2 = eo(P(t, T.taala - 0.1, 0.6)) * (1 - P(t, T.s2end - 0.1, 0.2));
	const dark = t > T.twist - 0.05 && t < T.future ? 1 - P(t, T.future - 0.3, 0.5) : 0;
	const nGrow = sp(t, T.d600 - 0.05, {damping: 12, stiffness: 140});
	const shard = t > T.tod ? cl((t - T.tod) / 3.2) : 0;
	return (
		<>
			<Rig t={t} />
			<color attach="background" args={['#07080B']} />
			<fog attach="fog" args={['#07080B', 10, 34]} />
			<ambientLight intensity={0.25 * (1 - dark)} />
			<pointLight position={[3, 4, 5]} intensity={90 * (1 - dark * 0.9)} color={sc === 'rsa' && red2 > 0.5 ? '#FF2A3C' : '#ffffff'} />
			<pointLight position={[-4, 1, 3]} intensity={60} color="#00F0FF" />
			<pointLight position={[0, -2, 4]} intensity={40} color="#FFB800" />
			{/* SCENE 1 */}
			{t < T.open + 0.3 && <group><Chai t={t} tx={tx} /><Phone t={t} tx={tx} /><Floor tx={tx} col="gridC" y={-1.25} o={0.28} /><Bokeh t={t} tx={tx} col="A" n={26} spread={12} z={-2} /></group>}
			{t > T.open + 0.2 && t < T.s1end + 0.05 && <Tunnel t={t} tx={tx} t0={T.open + 0.2} />}
			{/* SCENE 2 + 3 share the vault anchor */}
			{vis(t, T.s1end, T.nsaLine - 0.1, 0.2) && (
				<group>
					<VaultCore t={t} tx={tx} red={red2} />
					<Floor tx={tx} col={red2 > 0.5 ? 'gridR' : 'gridS'} y={-2.15} o={0.3} />
					{t > T.d300 - 0.1 && t < T.d600 + 0.3 && [-1, 1].map((sd) => {
						const a = sp(t, T.d300 - 0.1 + (sd > 0 ? 0.25 : 0), {damping: 16, stiffness: 120});
						const orb = (t - T.d300) * 0.7 * sd;
						const slam = eio(P(t, T.mult, T.d600 - T.mult));
						const pos = V(sd * lerp(1.25, 0.1, slam) + Math.sin(orb) * 0.2 * (1 - slam), lerp(-3, 0.4, a), Math.cos(orb) * 0.4 * (1 - slam));
						return <KeySlab key={sd} t={t} tx={tx} side={sd} pos={pos} o={a * (1 - P(t, T.d600, 0.15))} />;
					})}
					{t > T.d600 && t < T.d600 + 1.0 && <group><Ring r={0.3 + P(t, T.d600, 0.9) * 7} col={WH} w={0.04} o={1 - P(t, T.d600, 0.9)} rot={[Math.PI / 2, 0, 0]} pos={[0, 0.4, 0]} /><Ring r={0.3 + P(t, T.d600, 0.9) * 5} col={CY} w={0.06} o={1 - P(t, T.d600, 0.9)} rot={[0, 0, 0]} pos={[0, 0.4, 0]} /><Glow map={tx.glowW} pos={[0, 0.4, 0]} s={12 * (1 - P(t, T.d600, 0.5))} o={1} /></group>}
					<group position={[0, 0.4, 0]}><Crystal t={t} tx={tx} s={t > T.d600 - 0.05 && t < T.tod ? nGrow * 1.25 : t >= T.tod ? 1.25 : 0} col={red2 > 0.5 ? CY.clone().lerp(RD, 0.35) : CY} shards={shard} /></group>
					{false && <sprite position={[0, 2.8, 0]} scale={[3.2, 0.5, 1]}><spriteMaterial map={tx.d600} transparent opacity={cl(nGrow) * (1 - red2)} toneMapped={false} /></sprite>}
					{t > T.duniya - 0.2 && t < T.taala + 0.5 && <group><group position={[0, 2.2, -6]}><Globe t={t} tx={tx} r={2.6} col={CY} o={eo(P(t, T.duniya - 0.2, 0.8))} /></group><Padlocks t={t} t0={T.duniya} target={V(0, 2.2, -6)} /></group>}
					{t > T.phone - 0.4 && t < T.taala + 0.6 && (() => {
						const k = sp(t, T.phone - 0.4); const lk = eio(P(t, T.lock - 0.6, 0.6));
						const lp = V(lerp(0.5, 3.0, lk), lerp(2.5, 0.62, lk), lerp(-2, 2.45, lk));
						return <group>
							<group position={[3.0, -0.1, 2.2]} scale={k * 0.8} rotation={[0, -0.5 + t * 0.2, 0]}>
								<mesh><boxGeometry args={[1.1, 1.1, 1.1]} /><meshStandardMaterial color="#1c1505" metalness={0.9} roughness={0.25} emissive={AU} emissiveIntensity={0.25} /></mesh>
								<mesh scale={1.02}><boxGeometry args={[1.1, 1.1, 1.1]} /><meshBasicMaterial color={AU} wireframe toneMapped={false} /></mesh>
								<sprite position={[0, 0.95, 0]} scale={[1.4, 0.7, 1]}><spriteMaterial map={tx.rupee} transparent toneMapped={false} /></sprite>
							</group>
							<group position={lp} scale={0.75}><Lock3D col={lk >= 1 ? AU : CY} emissive={1} /></group>
							{t > T.lock && t < T.lock + 0.6 && <group position={[3.0, 0.5, 2.5]}>{Array.from({length: 30}).map((_, i) => { const d = V(rnd(i) - 0.5, rnd(i + 1) - 0.2, rnd(i + 2) - 0.3).normalize().multiplyScalar(P(t, T.lock, 0.5) * 1.6); return <mesh key={i} position={d}><sphereGeometry args={[0.025, 6, 6]} /><meshBasicMaterial color={i % 2 ? AU : WH} toneMapped={false} /></mesh>; })}<Glow map={tx.glowA} pos={[0, 0, 0]} s={3 * (1 - P(t, T.lock, 0.5))} o={1} /></group>}
						</group>;
					})()}
					{red2 > 0 && <group position={[0, 0.4, 0]}>
						{[0, 1, 2, 3].map((k) => <Ring key={k} r={2.0} col={RD} w={0.012} o={0.6 * red2} rot={[Math.PI / 2, 0, 0]} pos={[0, -1.6 + ((t * 0.9 + k * 0.8) % 3.2), 0]} />)}
						{t > T.lakhon + 0.4 && <mesh scale={1 + 0.04 * Math.sin(t * 40)}><icosahedronGeometry args={[2.3, 1]} /><meshBasicMaterial color={RD} wireframe transparent opacity={0.85 * (1 - P(t, T.s2end - 0.2, 0.3))} toneMapped={false} /></mesh>}
					</group>}
					{/* quantum */}
					{t > T.future - 0.4 && (() => {
						const d = eio(P(t, T.future - 0.4, 1.8));
						const beam = P(t, T.minutes, 0.5) * (1 - P(t, T.tod + 0.8, 0.4));
						return <group>
							<group position={[0, lerp(11, 4.6, d), 0]}><Chandelier t={t} tx={tx} glow={beam + amp(t) * 0.5} /></group>
							<LightCone pos={[0, lerp(11, 4.6, d) - 3.5, 0]} col={CY} h={7} r={2.6} o={0.07 * d} />
							<LightCone pos={[-2.5, 4, -2]} col={WH} h={9} r={1.4} o={0.04 * d} rot={[0, 0, 0.3]} />
							<LightCone pos={[2.5, 4, -2]} col={WH} h={9} r={1.4} o={0.04 * d} rot={[0, 0, -0.3]} />
							{beam > 0 && <group position={[0, 1.4, 0]}>
								<mesh scale={[1, beam, 1]} position={[0, 0.3, 0]}><cylinderGeometry args={[0.09, 0.09, 1.7, 16]} /><meshBasicMaterial color="#e6ffff" toneMapped={false} /></mesh>
								<mesh scale={[1, beam, 1]} position={[0, 0.3, 0]}><cylinderGeometry args={[0.3, 0.3, 1.7, 16]} /><meshBasicMaterial color={CY} transparent opacity={0.35} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
								<Glow map={tx.glowC} pos={[0, -0.6, 0]} s={3 + 2 * Math.sin(t * 30)} o={beam} />
							</group>}
						</group>;
					})()}
					<Bokeh t={t} tx={tx} col={red2 > 0.5 ? 'R' : t > T.future ? 'C' : 'A'} n={30} spread={16} z={2} />
				</group>
			)}
			{/* doc backdrop */}
			{vis(t, T.nsaLine - 0.1, T.matlab - 0.1, 0.2) && <group><Bokeh t={t} tx={tx} col="R" n={40} spread={14} z={0} /><mesh position={[0, 0, -4]}><planeGeometry args={[30, 30]} /><meshBasicMaterial map={tx.gridR} transparent opacity={0.12} /></mesh></group>}
			{/* harvest vault */}
			{vis(t, T.matlab - 0.1, T.s3end, 0.2) && <group><HarvestVault t={t} tx={tx} /><Floor tx={tx} col="gridR" y={-2.75} o={0.25} /><Warp t={t} k={Math.sin(Math.PI * P(t, T.ten - 0.1, 1.5))} col={CY} /><Bokeh t={t} tx={tx} col={t > T.khol ? 'R' : 'C'} n={30} spread={16} z={2} /></group>}
			{/* bio */}
			{vis(t, T.s3end, T.pause2, 0.2) && <group><Helix t={t} tx={tx} /><Bokeh t={t} tx={tx} col="R" n={30} spread={14} z={0} /></group>}
			{/* final */}
			{t > T.pause2 - 0.1 && <group position={[0, 1.25, 0]}>
				<Globe t={t} tx={tx} r={1.55} col={t > T.pq ? EM : RD} o={P(t, T.pause2, 0.6) * 0.9} shield={P(t, T.isliye, 0.6)} wave={P(t, T.pq - 0.3, 1.4)} />
				<Glow map={t > T.pq ? tx.glowG : tx.glowR} pos={[0, 0, -1]} s={9} o={0.4 * P(t, T.isliye, 0.6)} />
				<Bokeh t={t} tx={tx} col={t > T.pq ? 'G' : 'R'} n={36} spread={16} z={2} />
			</group>}
			<EffectComposer multisampling={0}>
				<Bloom intensity={1.0} luminanceThreshold={0.62} luminanceSmoothing={0.2} mipmapBlur radius={0.75} />
				<ChromaticAberration offset={ca} radialModulation={false} modulationOffset={0} blendFunction={BlendFunction.NORMAL} />
				<Vignette darkness={0.72} offset={0.3} />
				<Noise opacity={0.045} blendFunction={BlendFunction.OVERLAY} />
			</EffectComposer>
		</>
	);
};
