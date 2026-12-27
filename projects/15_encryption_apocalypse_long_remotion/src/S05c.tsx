import React from 'react';
import {AbsoluteFill} from 'remotion';
import {LN, WL, P, cl, eo, eio, lerp, rnd} from './time';
import {C, MONT, MONO, SG, GlitchText, Kicker, Glass, Type, pop} from './ui';
import {Lock, Key, Hacker, Head, Chip, vis, digits} from './kit';
import {Logo} from './Logo';
const S = 'seg_05'; const L = (i: number) => LN(S, i).s; const w = (i: number, x: string, n = 0) => WL(S, i, x, n);
/* ---------- H: Elliptic curve (60-76) */
type Pt = [number, number];
const add = (p: Pt, q: Pt): Pt => {const l = p[0] === q[0] && p[1] === q[1] ? (3 * p[0] * p[0]) / (2 * p[1]) : (q[1] - p[1]) / (q[0] - p[0]); const x = l * l - p[0] - q[0]; return [x, l * (p[0] - x) - p[1]];};
const G0: Pt = [-1, Math.sqrt(6)];
const MULT: Pt[] = (() => {const a: Pt[] = [G0]; let p = add(G0, G0); a.push(p); for (let i = 0; i < 40; i++) {p = add(p, G0); a.push(p);} return a;})();
const X0 = -2.4, SX = 230, SY = 58, CX = 220, CY = 600;
const px = (x: number) => CX + (x - X0) * SX, py = (y: number) => CY - y * SY;
const curve = (sgn: number) => {let d = ''; const xm = -Math.cbrt(7); for (let i = 0; i <= 240; i++) {const x = xm + Math.pow(i / 240, 1.6) * (4.3 - xm); const y = sgn * Math.sqrt(Math.max(0, x * x * x + 7)); d += (i ? 'L' : 'M') + px(x).toFixed(1) + ' ' + py(y).toFixed(1);} return d;};
const CU = curve(1), CD = curve(-1);
const lineThrough = (a: Pt, b: Pt, ext = 1.5): [Pt, Pt] => {const dx = b[0] - a[0], dy = b[1] - a[1]; const n = Math.hypot(dx, dy) || 1; return [[a[0] - (dx / n) * ext, a[1] - (dy / n) * ext], [b[0] + (dx / n) * ext, b[1] + (dy / n) * ext]];};
export const H: React.FC<{t: number; f: number}> = ({t, f}) => {
	const title = L(60); const draw = eo(P(t, w(62, 'simple') , 1.8));
	const gAt = w(65, 'g'); const tan1 = w(67, 'seedhi'); const flip1 = L(68); const j1 = w(69, '1'); const sec2 = w(69, 'phir'); const flip2 = L(71); const many = L(72);
	const keyAt = L(73); const landAt = L(74); const guess = L(75); const arab = w(76, 'arabon');
	const showCurve = vis(t, L(62) - 0.2, L(77) + 0.3);
	const inView = (p: Pt) => p[0] > -2.3 && p[0] < 4.3 && Math.abs(p[1]) < 8.5;
	const G2 = MULT[1], R1: Pt = [G2[0], -G2[1]], G3 = MULT[2], R2: Pt = [G3[0], -G3[1]];
	const jumps = t < many ? (t > flip2 + 0.4 ? 2 : t > flip1 + 0.4 ? 1 : 0) : Math.min(29, 2 + Math.floor(Math.pow(P(t, many, keyAt - many), 1.3) * 27));
	const cur: Pt = (() => {if (jumps < 2) return jumps === 1 ? G2 : G0; for (let j = jumps; j >= 1; j--) if (inView(MULT[j])) return MULT[j]; return G2;})();
	return (
		<AbsoluteFill>
			{t < L(62) + 0.3 && <AbsoluteFill style={{opacity: vis(t, title, L(62) + 0.3)}}>
				<div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
					<Kicker color={C.s}>DOOSRA TAALA</Kicker>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 96, color: C.cy, marginTop: 14, textShadow: `0 0 40px ${C.cy}66`}}><Type t={t} at={w(60, 'elliptic') - 0.1} cps={22} text="ELLIPTIC CURVE" /></div>
					<div style={{fontFamily: MONT, fontWeight: 800, fontSize: 64, color: C.w}}><Type t={t} at={w(60, 'cryptography')} cps={22} text="CRYPTOGRAPHY" cursor={false} /></div>
					<div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 6, color: C.au, marginTop: 30, opacity: pop(t, L(61))}}>SABSE KHOOBSURAT CHEEZ ✦</div>
				</div>
			</AbsoluteFill>}
			{showCurve > 0 && <AbsoluteFill style={{opacity: showCurve}}>
				<div style={{position: 'absolute', left: 80, top: 60, fontFamily: MONO, fontWeight: 800, fontSize: 64, color: C.w, opacity: pop(t, w(63, 'y') - 0.2)}}><Type t={t} at={w(63, 'y') - 0.2} cps={14} text="y² = x³ + 7" /></div>
				{t > L(64) && <div style={{position: 'absolute', left: 84, top: 160, display: 'flex', alignItems: 'center', gap: 14, opacity: pop(t, L(64))}}><Logo name="bitcoin" size={44} color={C.au} /><span style={{fontFamily: SG, fontWeight: 700, fontSize: 30, color: C.au}}>Bitcoin runs on this curve</span></div>}
				<svg width={1920} height={1080} style={{position: 'absolute'}}>
					{Array.from({length: 13}).map((_, i) => <line key={'v' + i} x1={px(-2 + i * 0.5)} x2={px(-2 + i * 0.5)} y1={80} y2={1040} stroke="rgba(255,255,255,.05)" />)}
					<line x1={px(X0)} x2={px(4.3)} y1={py(0)} y2={py(0)} stroke="rgba(255,255,255,.25)" />
					<line x1={px(0)} x2={px(0)} y1={80} y2={1040} stroke="rgba(255,255,255,.15)" />
					{[CU, CD].map((d, i) => <path key={i} d={d} fill="none" stroke={C.cy} strokeWidth={5} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} style={{filter: `drop-shadow(0 0 10px ${C.cy})`}} />)}
					{/* jump 1: tangent at G */}
					{t > tan1 && t < many + 0.5 && (() => {const [a, b] = lineThrough(G0, R1, 1.2); const k = eo(P(t, tan1, 0.8)); return <line x1={px(a[0])} y1={py(a[1])} x2={px(lerp(a[0], b[0], k))} y2={py(lerp(a[1], b[1], k))} stroke={C.au} strokeWidth={3} opacity={t > sec2 ? 0.25 : 0.9} />;})()}
					{t > tan1 + 0.6 && t < many + 0.5 && <circle cx={px(R1[0])} cy={py(R1[1])} r={11} fill="none" stroke={C.au} strokeWidth={3} />}
					{t > flip1 && t < many + 0.5 && <line x1={px(R1[0])} y1={py(R1[1])} x2={px(R1[0])} y2={py(lerp(R1[1], G2[1], eo(P(t, flip1, 0.6))))} stroke={C.w} strokeWidth={2} strokeDasharray="8 8" />}
					{/* jump 2: secant G - 2G */}
					{t > sec2 && t < many + 0.5 && (() => {const [a, b] = lineThrough(G0, R2, 1.0); const k = eo(P(t, sec2, 0.8)); return <line x1={px(a[0])} y1={py(a[1])} x2={px(lerp(a[0], b[0], k))} y2={py(lerp(a[1], b[1], k))} stroke={C.au} strokeWidth={3} opacity={0.9} />;})()}
					{t > sec2 + 0.6 && t < many + 0.5 && <circle cx={px(R2[0])} cy={py(R2[1])} r={11} fill="none" stroke={C.au} strokeWidth={3} />}
					{t > flip2 && t < many + 0.5 && <line x1={px(R2[0])} y1={py(R2[1])} x2={px(R2[0])} y2={py(lerp(R2[1], G3[1], eo(P(t, flip2, 0.6))))} stroke={C.w} strokeWidth={2} strokeDasharray="8 8" />}
					{/* trail of many jumps */}
					{t > many && MULT.slice(1, jumps + 1).filter(inView).map((p, i) => <circle key={i} cx={px(p[0])} cy={py(p[1])} r={6} fill={C.au} opacity={0.35} />)}
					{/* G */}
					{t > gAt - 0.2 && <g opacity={pop(t, gAt - 0.2)}><circle cx={px(G0[0])} cy={py(G0[1])} r={16} fill="#FF8A00" style={{filter: 'drop-shadow(0 0 14px #FF8A00)'}} /><text x={px(G0[0]) - 50} y={py(G0[1]) - 24} fill="#FF8A00" fontFamily={MONT} fontWeight={900} fontSize={42}>G</text></g>}
					{/* current point */}
					{jumps > 0 && inView(cur) && <g><circle cx={px(cur[0])} cy={py(cur[1])} r={14 + 4 * Math.sin(t * 8)} fill={t > landAt ? C.g : C.cy} style={{filter: `drop-shadow(0 0 16px ${t > landAt ? C.g : C.cy})`}} />{[0, 1].map((j) => {const k = ((t * 1.2 + j * 0.5) % 1); return <circle key={j} cx={px(cur[0])} cy={py(cur[1])} r={14 + k * 60} fill="none" stroke={C.cy} strokeWidth={2} opacity={1 - k} />;})}</g>}
				</svg>
				{/* jump counter */}
				{jumps > 0 && <div style={{position: 'absolute', right: 90, top: 70, textAlign: 'right'}}><div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 5, color: C.s}}>JUMPS</div><div style={{fontFamily: MONT, fontWeight: 900, fontSize: 110, color: C.au, lineHeight: 1}}>{jumps}</div></div>}
				{t > keyAt && <div style={{position: 'absolute', right: 90, top: 260, opacity: pop(t, keyAt)}}><Chip color={C.au}>JUMP COUNT = SECRET KEY</Chip></div>}
				{t > landAt && <div style={{position: 'absolute', right: 90, top: 350, opacity: pop(t, landAt)}}><Chip color={C.g}>LANDING POINT = KHULA TAALA</Chip></div>}
				{t > guess && <div style={{position: 'absolute', right: 90, top: 440, opacity: pop(t, guess)}}><Chip color={C.r}>GUESS: KITNI JUMPS? ?</Chip></div>}
				{t > arab - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center', opacity: pop(t, arab - 0.2)}}>
					<GlitchText t={t} at={arab - 0.2} style={{fontFamily: MONT, fontWeight: 900, fontSize: 88, color: C.r, textShadow: '0 0 40px rgba(255,42,60,.5)'}}>ARABON SAAL</GlitchText>
					<div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 8, color: C.s}}>BILLIONS OF YEARS</div></div>}
				{t > w(76, 'bitcoin') && <div style={{position: 'absolute', left: 90, bottom: 110, display: 'flex', gap: 24, opacity: pop(t, w(76, 'bitcoin'))}}><Chip color={C.g}><Logo name="bitcoin" size={34} color={C.au} /> LOCKED</Chip><Chip color={C.g}><Logo name="whatsapp" size={34} color={C.g} /> LOCKED</Chip></div>}
			</AbsoluteFill>}
		</AbsoluteFill>
	);
};
/* ---------- I: summary (77-78) */
export const I: React.FC<{t: number}> = ({t}) => {
	const items = ['UPI', 'NET BANKING', 'WHATSAPP', 'AADHAAR', 'DEBIT CARD', 'SHOPPING'];
	return <AbsoluteFill>
		<div style={{position: 'absolute', left: 0, right: 0, top: 170, display: 'flex', justifyContent: 'center', gap: 22, flexWrap: 'wrap', padding: '0 160px'}}>
			{items.map((s, i) => <Chip key={s} color={C.cy} style={{opacity: pop(t, L(77) + 0.5 + i * 0.45)}}>{s}</Chip>)}
		</div>
		<svg width={1920} height={1080} style={{position: 'absolute'}}>{items.map((_, i) => <line key={i} x1={360 + i * 240} y1={260} x2={960} y2={560} stroke={C.cy} strokeWidth={2} opacity={0.4 * pop(t, L(77) + 1 + i * 0.4)} />)}</svg>
		<div style={{position: 'absolute', left: 760, top: 500, width: 400, textAlign: 'center', opacity: pop(t, w(77, 'bharose'))}}>
			<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 88, color: C.au}}>EK BHAROSA</div>
		</div>
		<Head t={t} at={L(78)} top={720} size={46} text={<>HACKER IN MATH TRICKS KO <span style={{color: C.g}}>JALDI SOLVE NAHI KAR PAYEGA</span></>} />
	</AbsoluteFill>;
};
/* ---------- J: quantum (79-84) */
export const J: React.FC<{t: number; f: number}> = ({t, f}) => {
	const qc = vis(t, L(79), L(83)); const ai = vis(t, L(83), L(85));
	const slice = w(81, 'ulta'); const open = L(82);
	const chand = (
		<svg width={520} height={640} viewBox="0 0 260 320">
			<line x1="130" y1="0" x2="130" y2="40" stroke="#C9A24A" strokeWidth="3" />
			{[0, 1, 2, 3].map((i) => <g key={i}><ellipse cx="130" cy={50 + i * 60} rx={110 - i * 18} ry={14 - i * 2} fill="none" stroke="#D4AF37" strokeWidth={4} style={{filter: 'drop-shadow(0 0 8px #FFB800)'}} />
				{Array.from({length: 10 - i * 2}).map((_, j) => {const x = 130 - (110 - i * 18) + (j / (9 - i * 2)) * 2 * (110 - i * 18); return <line key={j} x1={x} y1={50 + i * 60} x2={130 + (x - 130) * 0.82} y2={110 + i * 60} stroke="#C9A24A" strokeWidth={1.6} />;})}</g>)}
			<rect x="118" y="270" width="24" height="40" rx="5" fill="#00F0FF" style={{filter: 'drop-shadow(0 0 14px #00F0FF)'}} />
		</svg>
	);
	return <AbsoluteFill>
		{qc > 0 && <AbsoluteFill style={{opacity: qc}}>
			<Head t={t} at={L(79)} top={70} size={48} text={<>30 SAAL SE <span style={{color: C.r}}>EK KADWA SACH</span></>} />
			<div style={{position: 'absolute', left: 700, top: 160, transform: `translateY(${Math.sin(t * 1.3) * 10}px)`, opacity: pop(t, w(80, 'quantum') - 0.3)}}>{chand}
				<div style={{position: 'absolute', left: 0, right: 0, top: 650, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 6, color: C.cy}}>QUANTUM COMPUTER</div></div>
			{[[260, 'RSA'], [1420, 'ECC']].map(([x, lab], i) => {
				const k = P(t, slice + i * 0.25, 0.4); const op = P(t, open + i * 0.2, 0.5);
				return <div key={i} style={{position: 'absolute', left: x as number, top: 380}}>
					<div style={{transform: `translateY(${op * 30}px) rotate(${op * (i ? 14 : -14)}deg)`, opacity: 1 - op * 0.3}}><Lock size={220} open={op} color={op > 0.5 ? C.r : C.w} glow={op > 0.5} /></div>
					{k > 0 && k < 1 && <div style={{position: 'absolute', left: -40, top: 40 + k * 200, width: 300, height: 6, background: C.cy, boxShadow: `0 0 30px ${C.cy}`, transform: 'rotate(-18deg)'}} />}
					<div style={{textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 50, color: C.w, marginTop: 30}}>{lab}</div>
				</div>;
			})}
			{t > open && <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center', opacity: pop(t, open)}}><GlitchText t={t} at={open} style={{fontFamily: MONT, fontWeight: 900, fontSize: 70, color: C.r}}>BINA CHAABI KE KHUL JAYENGE!</GlitchText></div>}
		</AbsoluteFill>}
		{ai > 0 && <AbsoluteFill style={{opacity: ai, alignItems: 'center', justifyContent: 'center'}}>
			<Glass accent="rgba(0,240,255,.4)" style={{padding: '50px 70px', textAlign: 'center', maxWidth: 1300}}>
				<div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 6, color: C.s}}>AAP POOCHOGE —</div>
				<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 64, color: C.w, marginTop: 20}}>"Kya <span style={{color: C.cy}}>AI</span> ki wajah se ye math aasan ho gaya?"</div>
			</Glass>
			{t > L(84) && <div style={{position: 'absolute', left: 0, right: 0, bottom: 130, textAlign: 'center', opacity: pop(t, L(84))}}><span style={{fontFamily: MONT, fontWeight: 900, fontSize: 80, color: C.au}}>RUKO ✋</span><div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 6, color: C.s, marginTop: 10}}>AI TWIST • EK MINUTE MEIN</div></div>}
		</AbsoluteFill>}
	</AbsoluteFill>;
};
/* ---------- K: Harvest now decrypt later (85-98) */
export const K: React.FC<{t: number; f: number}> = ({t, f}) => {
	const a = vis(t, L(85), L(89)); const b = vis(t, L(89), L(96)); const c = vis(t, L(96), L(99));
	const split = eo(P(t, w(87, '10'), 1.2));
	return <AbsoluteFill>
		{a > 0 && <AbsoluteFill style={{opacity: a}}>
			<Head t={t} at={L(85)} top={80} size={50} text={<>EK AUR <span style={{color: C.r}}>DARAWNA SACH</span></>} sub={t > w(85, 'bada') ? 'BADA QUANTUM COMPUTER ABHI BANA HI NAHI' : undefined} />
			<div style={{position: 'absolute', left: 0, right: 0, top: 300, height: 560}}>
				{/* split-time vault */}
				<div style={{position: 'absolute', left: 960 - 640 - split * 40, top: 0, width: 620, height: 520, borderRadius: 24, border: `2px solid ${C.cy}`, background: 'rgba(0,240,255,.05)', overflow: 'hidden', opacity: pop(t, L(86))}}>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 80, color: C.cy, margin: 30}}>2026</div>
					<div style={{fontFamily: SG, fontWeight: 700, fontSize: 34, color: C.w, marginLeft: 30}}>Chura lo • Save karo</div>
					{Array.from({length: 18}).map((_, i) => <div key={i} style={{position: 'absolute', left: 40 + (i % 6) * 92, top: 260 + Math.floor(i / 6) * 80, width: 70, height: 56, borderRadius: 8, border: '1.5px solid rgba(0,240,255,.6)', background: 'rgba(0,240,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: pop(t, L(87) + i * 0.12, 0.3)}}><Lock size={26} color={C.cy} /></div>)}
				</div>
				<div style={{position: 'absolute', left: 960 + 20 + split * 40, top: 0, width: 620, height: 520, borderRadius: 24, border: `2px solid ${C.r}`, background: 'rgba(255,42,60,.05)', opacity: split}}>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 80, color: C.r, margin: 30}}>2036</div>
					<div style={{fontFamily: SG, fontWeight: 700, fontSize: 34, color: C.w, marginLeft: 30}}>Quantum computer → <span style={{color: C.r}}>khol do</span></div>
					{Array.from({length: 18}).map((_, i) => <div key={i} style={{position: 'absolute', left: 40 + (i % 6) * 92, top: 260 + Math.floor(i / 6) * 80, width: 70, height: 56, borderRadius: 8, border: '1.5px solid rgba(255,42,60,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: pop(t, L(88) + i * 0.08, 0.3)}}><Lock size={26} open={1} color={C.r} /></div>)}
				</div>
			</div>
			{t > L(86) && <Head t={t} at={L(86)} top={880} size={44} text={<>HACKERS KO WO COMPUTER <span style={{color: C.au}}>AAJ CHAHIYE HI NAHI</span></>} out={L(87)} />}
		</AbsoluteFill>}
		{b > 0 && <AbsoluteFill style={{opacity: b}}>
			<div style={{position: 'absolute', left: 120, top: 150, width: 760}}>
				<Glass accent="rgba(255,184,0,.4)" style={{padding: 40}}>
					<div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 4, color: C.au}}>● CLASSIFIED • ENCRYPTED STREAM</div>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 48, color: C.w, marginTop: 16}}>DEFENCE MINISTRY</div>
					<div style={{fontFamily: MONO, fontSize: 20, color: 'rgba(234,236,239,.55)', marginTop: 20, lineHeight: 1.5, wordBreak: 'break-all', height: 210, overflow: 'hidden'}}>{digits(380, Math.floor(t * 6)).replace(/(\d{4})/g, '$1 ').replace(/[0-3]/g, (d) => 'A9F#'[+d])}</div>
				</Glass>
				{t > L(90) && <div style={{marginTop: 26, opacity: pop(t, L(90))}}><Chip color={C.s}>AAJ: KACHRA — EK SHABD SAMAJH NAHI AAYEGA</Chip></div>}
				{t > L(91) && <div style={{marginTop: 18, opacity: pop(t, L(91))}}><Chip color={C.au}>…PAR SIRF AAJ KE LIYE</Chip></div>}
			</div>
			<div style={{position: 'absolute', left: 980, top: 200, width: 820, opacity: pop(t, L(89) + 1)}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 20}}><div style={{width: 22, height: 22, borderRadius: 11, background: C.r, opacity: 0.5 + 0.5 * Math.sin(t * 8)}} /><span style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.r, letterSpacing: 4}}>REC • HARVESTING</span></div>
				<div style={{marginTop: 30, fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.w}}>{(Math.max(0, t - L(89)) * 37.4).toFixed(1)} TB</div>
				<div style={{fontFamily: MONO, fontSize: 20, color: C.s, letterSpacing: 3}}>HAR EK BYTE SAVE • ILLUSTRATIVE</div>
				{t > L(93) && <div style={{marginTop: 50, opacity: pop(t, L(93))}}>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 56, color: C.r}}>10 SAAL BAAD → UNLOCKED</div>
					{['SPIES KE NAAM', 'WEAPONS BLUEPRINTS', 'HAR SECRET'].map((s, i) => <div key={s} style={{marginTop: 18, opacity: pop(t, (i === 0 ? L(94) : i === 1 ? w(94, 'weapons') : L(95)) - 0.1)}}><Chip color={C.r}>✕ {s}</Chip></div>)}
				</div>}
			</div>
		</AbsoluteFill>}
		{c > 0 && <AbsoluteFill style={{opacity: c}}>
			<div style={{position: 'absolute', left: 260, top: 130, width: 1400}}>
				<Glass accent="rgba(0,240,255,.35)" style={{padding: '40px 50px'}}>
					<div style={{display: 'flex', justifyContent: 'space-between'}}><span style={{fontFamily: MONO, fontSize: 20, letterSpacing: 4, color: C.cy}}>NSA • 2 DECEMBER 2026</span><span style={{fontFamily: MONO, fontSize: 20, color: C.s}}>NOT A HOLLYWOOD SCRIPT</span></div>
					<div style={{fontFamily: SG, fontWeight: 600, fontSize: 44, color: C.w, marginTop: 24, lineHeight: 1.35}}>Adversaries are <span style={{color: C.r}}>collecting encrypted data today</span> so they can decrypt it in the future.</div>
					<div style={{fontFamily: MONO, fontSize: 16, color: C.s, marginTop: 18, letterSpacing: 2}}>PARAPHRASED FROM NARRATION</div>
				</Glass>
			</div>
			{t > L(97) - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', opacity: pop(t, L(97) - 0.2)}}>
				<div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 8, color: C.s}}>EXPERTS ISE KEHTE HAIN</div>
				<GlitchText t={t} at={L(98) - 0.1} style={{fontFamily: MONT, fontWeight: 900, fontSize: 104, color: C.w, marginTop: 10, opacity: pop(t, L(98) - 0.1)}}><span style={{color: C.cy}}>HARVEST NOW,</span> <span style={{color: C.r}}>DECRYPT LATER</span></GlitchText>
			</div>}
		</AbsoluteFill>}
	</AbsoluteFill>;
};
/* ---------- Lx: dossier (99-101) */
export const Lx: React.FC<{t: number; f: number}> = ({t, f}) => {
	return <AbsoluteFill>
		<div style={{position: 'absolute', left: 140, top: 150, width: 900, transform: `perspective(1600px) rotateY(10deg) rotate(-2deg)`, opacity: pop(t, L(99))}}>
			<div style={{background: '#D9D2C0', borderRadius: 6, padding: '44px 50px', boxShadow: '0 40px 100px rgba(0,0,0,.7)', filter: 'grayscale(.3)'}}>
				<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 20, color: '#333', letterSpacing: 3}}><span>CASE FILE • 2015</span><span>US GOVERNMENT SYSTEMS</span></div>
				<div style={{height: 2, background: '#333', margin: '18px 0'}} />
				<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 52, color: '#111'}}>2015 US BREACH</div>
				<div style={{display: 'flex', gap: 40, marginTop: 30}}>
					<div style={{opacity: pop(t, w(99, '2.15'))}}><div style={{fontFamily: MONT, fontWeight: 900, fontSize: 84, color: '#B3001B'}}>21.5M</div><div style={{fontFamily: SG, fontWeight: 700, fontSize: 26, color: '#222'}}>security files (2.15 crore)</div></div>
					<div style={{opacity: pop(t, w(99, '56'))}}><div style={{fontFamily: MONT, fontWeight: 900, fontSize: 84, color: '#B3001B'}}>5.6M</div><div style={{fontFamily: SG, fontWeight: 700, fontSize: 26, color: '#222'}}>fingerprints (56 lakh)</div></div>
				</div>
				<div style={{position: 'absolute', right: 40, top: 140, padding: '8px 18px', border: '4px solid #B3001B', color: '#B3001B', fontFamily: MONT, fontWeight: 900, fontSize: 34, transform: `rotate(-10deg) scale(${lerp(1.8, 1, eo(P(t, w(99, 'chura'), 0.3)))})`, opacity: P(t, w(99, 'chura'), 0.12)}}>STOLEN</div>
			</div>
		</div>
		{t > L(100) && <div style={{position: 'absolute', left: 1120, top: 220, width: 680, opacity: pop(t, L(100))}}>
			<Chip color={C.g}>PASSWORD → BADAL SAKTE HO ✓</Chip>
			<div style={{marginTop: 30, opacity: pop(t, w(100, 'fingerprints'))}}><Chip color={C.r}>FINGERPRINTS → KABHI NAHI ✕</Chip></div>
			<svg width="300" height="300" viewBox="0 0 100 100" style={{marginTop: 40, marginLeft: 160, opacity: pop(t, w(100, 'fingerprints'))}}>{Array.from({length: 8}).map((_, i) => <ellipse key={i} cx="50" cy="55" rx={8 + i * 5} ry={10 + i * 6} fill="none" stroke={C.r} strokeWidth="2" strokeDasharray={`${20 + i * 6} 6`} />)}</svg>
		</div>}
		{t > L(101) && <div style={{position: 'absolute', left: 0, right: 0, bottom: 80, textAlign: 'center', opacity: pop(t, L(101))}}><Chip color={C.au}>INDIA • 2020–2022 — AISI HI KHABREIN</Chip></div>}
	</AbsoluteFill>;
};
