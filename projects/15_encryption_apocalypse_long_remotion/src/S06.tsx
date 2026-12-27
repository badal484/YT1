import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {Item, LN, WL, P, cl, eo, lerp, rnd} from './time';
import {C, MONT, MONO, SG, Grain, Vignette, GlitchText, Kicker, Glass, pop} from './ui';
import {Lock, Hacker, Head, Chip, vis} from './kit';
const S = 'seg_06'; const L = (i: number) => LN(S, i).s; const w = (i: number, x: string, n = 0) => WL(S, i, x, n);
const N = 6;
const Lattice: React.FC<{t: number; target: number; red: number; scale?: number}> = ({t, target, red, scale = 1}) => {
	const pts = useMemo(() => {const a: number[][] = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (let k = 0; k < N; k++) a.push([i - (N - 1) / 2 + (rnd(i * 9 + j) - .5) * .25, j - (N - 1) / 2 + (rnd(j * 7 + k) - .5) * .25, k - (N - 1) / 2]); return a;}, []);
	const ay = t * 0.35, ax = 0.45 + Math.sin(t * 0.2) * 0.15;
	const pr = (p: number[]) => {let [x, y, z] = p; const cx = Math.cos(ay), sx = Math.sin(ay); [x, z] = [x * cx - z * sx, x * sx + z * cx]; const c2 = Math.cos(ax), s2 = Math.sin(ax); [y, z] = [y * c2 - z * s2, y * s2 + z * c2]; const d = 9 / (9 + z); return [960 + x * 120 * d * scale, 560 + y * 120 * d * scale, d];};
	const P2 = pts.map(pr); const idx = (i: number, j: number, k: number) => (i * N + j) * N + k;
	const lines: React.ReactNode[] = [];
	for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (let k = 0; k < N; k++) {
		const a = P2[idx(i, j, k)];
		[[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(([di, dj, dk], q) => {const ii = i + di, jj = j + dj, kk = k + dk; if (ii >= N || jj >= N || kk >= N) return; const b = P2[idx(ii, jj, kk)]; lines.push(<line key={`${i}${j}${k}${q}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="rgba(234,236,239,1)" strokeOpacity={0.08 + 0.14 * (a[2] - 0.6)} strokeWidth={1.2} />);});
	}
	const tg = P2[idx(2, 3, 4)];
	return <svg width={1920} height={1080} style={{position: 'absolute'}}>
		{lines}
		{P2.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={2.6 * p[2]} fill="#EAECEF" opacity={0.25 + 0.5 * (p[2] - 0.6)} />)}
		{target > 0 && <g opacity={target}><circle cx={tg[0]} cy={tg[1]} r={12} fill={C.r} style={{filter: `drop-shadow(0 0 14px ${C.r})`}} />{[0, 1].map((j) => {const k = (t * 0.9 + j * 0.5) % 1; return <circle key={j} cx={tg[0]} cy={tg[1]} r={14 + k * 70} fill="none" stroke={C.r} strokeWidth={2} opacity={1 - k} />;})}</g>}
		{red > 0 && Array.from({length: 7}).map((_, i) => {const a = P2[(i * 37) % P2.length], b = P2[(i * 61 + 11) % P2.length]; return <line key={'r' + i} x1={a[0]} y1={a[1]} x2={lerp(a[0], b[0], red)} y2={lerp(a[1], b[1], red)} stroke={C.r} strokeWidth={2.5} opacity={0.8} />;})}
	</svg>;
};
export const S06: React.FC<{it: Item; t: number; f: number}> = ({it, t, f}) => {
	const latV = vis(t, it.s, L(8)); const newsV = vis(t, L(8), L(11)); const fcV = vis(t, L(11), L(16)); const sumV = vis(t, L(16), it.e + 1);
	const fo = 1 - P(t, it.e - 0.25, 0.25);
	const hl = eo(P(t, w(14, 'practical') - 0.3, 1.4));
	return (
		<AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
			{latV > 0 && <AbsoluteFill style={{opacity: latV}}>
				<Lattice t={t} target={pop(t, L(4))} red={0} scale={lerp(0.8, 1.15, eo(P(t, it.s, 8)))} />
				<Head t={t} at={L(0)} out={L(1)} top={80} size={46} text={<>EK AUR <span style={{color: C.cy}}>KHATARNAK TAALA</span></>} />
				{t > L(1) - 0.2 && t < L(2) + 0.3 && <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', opacity: vis(t, L(1) - 0.2, L(2) + 0.3)}}><GlitchText t={t} at={L(1) - 0.2} style={{fontFamily: MONT, fontWeight: 900, fontSize: 170, color: C.w, letterSpacing: 14, textShadow: '0 0 50px rgba(0,0,0,.9)'}}>LATTICES</GlitchText></div>}
				{t > L(2) && t < L(4) && <Head t={t} at={w(2, '3d') - 0.1} top={80} size={50} out={L(4)} text={t > L(3) - 0.1 ? <><span style={{textDecoration: 'line-through', color: C.s}}>3D</span> → <span style={{color: C.au}}>HUNDREDS OF DIMENSIONS</span></> : <>POINTS KA JAAL — <span style={{color: C.s}}>3D MEIN NAHI</span></>} />}
				{t > L(4) && <Head t={t} at={L(4)} top={80} size={46} out={L(6)} text={<>EK <span style={{color: C.r}}>CHHUPA HUA DOT</span> — DHOONDHNA NAMUMKIN</>} sub={t > L(5) ? 'QUANTUM-SAFE? (MAANA JAATA THA)' : undefined} />}
				{t > L(6) && <div style={{position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', justifyContent: 'center', gap: 30, alignItems: 'center', opacity: pop(t, L(6))}}>
					<Chip color={C.s}>PURANE TAALE (RSA / ECC)</Chip><span style={{fontFamily: MONT, fontWeight: 900, fontSize: 50, color: C.cy, opacity: pop(t, L(7))}}>→</span><Chip color={C.cy} style={{opacity: pop(t, L(7))}}>NAYE LATTICE TAALE</Chip>
				</div>}
				{t > L(6) && <Head t={t} at={L(6)} top={80} size={50} text={<>YE <span style={{color: C.g}}>WAADA</span> THA • KARODON KHARCH</>} />}
			</AbsoluteFill>}
			{newsV > 0 && <AbsoluteFill style={{opacity: newsV}}>
				<div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><GlitchText t={t} at={L(8)} style={{fontFamily: MONT, fontWeight: 900, fontSize: 90, color: C.au}}>PHIR AAYA NOVEMBER 2026</GlitchText></div>
				{t > L(9) - 0.2 && <div style={{position: 'absolute', left: 300, top: 330, width: 1320, opacity: pop(t, L(9) - 0.2), transform: `translateY(${(1 - pop(t, L(9) - 0.2)) * 40}px)`}}>
					<Glass style={{padding: '44px 56px'}}>
						<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 20, letterSpacing: 4, color: C.s}}><span>RESEARCH • ANTHROPIC</span><span>30 NOV 2026</span></div>
						<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 52, color: C.w, marginTop: 22, lineHeight: 1.2}}>AI models find theoretical paths for future quantum attacks on <span style={{color: C.r}}>lattice cryptography</span></div>
						<div style={{fontFamily: MONO, fontSize: 16, color: C.s, marginTop: 20, letterSpacing: 2}}>HEADLINE SUMMARISED FROM NARRATION</div>
					</Glass>
				</div>}
			</AbsoluteFill>}
			{fcV > 0 && <AbsoluteFill style={{opacity: fcV}}>
				<div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center'}}><div style={{display: 'inline-flex', alignItems: 'center', gap: 16, padding: '14px 30px', borderRadius: 40, background: 'rgba(22,199,132,.15)', border: `3px solid ${C.g}`, fontFamily: MONT, fontWeight: 900, fontSize: 40, color: C.g, letterSpacing: 4, transform: `scale(${lerp(1.4, 1, eo(P(t, L(11), 0.4)))})`}}>✓ FACT CHECK</div></div>
				{t > L(12) && t < L(14) + 0.1 && <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', opacity: vis(t, L(12), L(14) - 0.15, 0.4, 0.25)}}>
					<div style={{fontFamily: SG, fontWeight: 600, fontSize: 50, color: C.w}}>"Claude aaj hi saare taale tod sakta hai"</div>
					{t > L(13) - 0.1 && <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 120, color: C.r, marginTop: 30, transform: `rotate(-4deg) scale(${lerp(1.6, 1, eo(P(t, L(13) - 0.1, 0.25)))})`}}>✕ GALAT</div>}
				</div>}
				{t > L(14) + 0.05 && <div style={{position: 'absolute', left: 260, top: 280, width: 1400, opacity: pop(t, L(14) + 0.05)}}>
					<Glass style={{padding: '50px 60px', background: 'rgba(236,236,232,.96)', border: 'none'}}>
						<div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 4, color: '#555'}}>ANTHROPIC • RESEARCH NOTE</div>
						<div style={{fontFamily: SG, fontWeight: 500, fontSize: 46, color: '#111', marginTop: 22, lineHeight: 1.5}}>
							The research has <span style={{backgroundImage: 'linear-gradient(rgba(22,199,132,.5), rgba(22,199,132,.5))', backgroundRepeat: 'no-repeat', backgroundSize: `${hl * 100}% 100%`, padding: '2px 4px', borderRadius: 4}}>no practical real-world consequences for today's security systems</span>.
						</div>
					</Glass>
				</div>}
				{t > L(15) && <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', opacity: pop(t, L(15))}}><Chip color={C.au}>⚠ PAR: STRUCTURED LATTICE TAALE BHI ZYADA DER SAFE NAHI</Chip></div>}
			</AbsoluteFill>}
			{sumV > 0 && <AbsoluteFill style={{opacity: sumV * fo}}>
				<Head t={t} at={L(16)} top={90} size={60} text={<>POORI <span style={{color: C.au}}>PICTURE</span> JODO</>} />
				<div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', gap: 60}}>
					{[[w(16, 'hackers'), 'HACKERS', 'ROZ DATA JAMA', C.r], [L(17), 'AI MODELS', 'HAR MAHINE TEZ', C.cy], [L(18), 'TECH LEADERS', 'KHUD KYA BOL RAHE HAIN?', C.au]].map(([at, a, b, col], i) => (
						<Glass key={i} accent={`${col}88`} style={{width: 470, padding: 40, opacity: pop(t, at as number), transform: `translateY(${(1 - pop(t, at as number)) * 40}px)`}}>
							<div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 4, color: col as string}}>0{i + 1}</div>
							<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 48, color: C.w, marginTop: 12}}>{a}</div>
							<div style={{fontFamily: SG, fontWeight: 600, fontSize: 30, color: C.s, marginTop: 10}}>{b}</div>
						</Glass>))}
				</div>
				{t > w(18, 'zara') - 0.1 && <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', opacity: pop(t, w(18, 'zara') - 0.1)}}><span style={{fontFamily: MONT, fontWeight: 900, fontSize: 90, color: C.w}}>ZARA <span style={{color: C.cy}}>SUNO</span> →</span></div>}
			</AbsoluteFill>}
			<Vignette k={0.6} />
			<Grain f={f} />
		</AbsoluteFill>
	);
};
