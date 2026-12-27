import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Item, W, LN, P, cl, eo, eio, lerp, rnd} from './time';
import {C, MONT, MONO, SG, Grain, Vignette, GlitchText, Kicker, Source, Glass, Type, pop} from './ui';
const Doc: React.FC<{t: number; at: number; f: number; shake: number}> = ({t, at, f, shake}) => {
	const k = eo(P(t, at, 0.9)); const ul = eo(P(t, at + 2.2, 0.8));
	const sh = shake > 0 ? (rnd(f) - 0.5) * 16 * shake : 0;
	return (
		<div style={{position: 'absolute', left: 960 - 430, top: 120, width: 860, height: 860, perspective: 1600}}>
			<div style={{width: '100%', height: '100%', transform: `rotateY(${lerp(-38, -14, k) + Math.sin(t * 0.4) * 2}deg) rotateX(${lerp(18, 6, k)}deg) translateZ(${lerp(-500, 0, k)}px) translateX(${sh}px)`, opacity: k}}>
				<Glass accent="rgba(0,240,255,.35)" style={{position: 'absolute', inset: 0, padding: '56px 64px', boxShadow: '0 0 80px rgba(0,240,255,.12), 0 40px 120px rgba(0,0,0,.7)'}}>
					<div style={{display: 'flex', alignItems: 'center', gap: 22}}>
						<div style={{width: 84, height: 84, borderRadius: 42, border: `2px solid ${C.w}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 22, color: C.w, letterSpacing: 1}}>NSA</div>
						<div>
							<div style={{fontFamily: MONO, fontSize: 16, letterSpacing: 4, color: C.s}}>THE WHITE HOUSE • NATIONAL SECURITY AGENCY</div>
							<div style={{fontFamily: MONT, fontWeight: 800, fontSize: 34, color: C.w, marginTop: 6}}>Advisory: Quantum-Resistant Cryptography</div>
						</div>
					</div>
					<div style={{height: 1, background: 'rgba(255,255,255,.18)', margin: '30px 0'}} />
					<div style={{fontFamily: MONO, fontSize: 22, color: C.cy, letterSpacing: 3}}>DATED • 2 DECEMBER 2026</div>
					{[0.92, 0.85, 0.97, 0.7].map((w, i) => <div key={i} style={{height: 14, width: `${w * 100}%`, background: 'rgba(255,255,255,.12)', borderRadius: 4, marginTop: 24}} />)}
					<div style={{position: 'relative', marginTop: 34, fontFamily: SG, fontWeight: 600, fontSize: 38, color: C.w, lineHeight: 1.35}}>
						Organizations should move to <span style={{position: 'relative'}}>post-quantum cryptography<span style={{position: 'absolute', left: 0, bottom: -6, height: 5, width: `${ul * 100}%`, background: C.r, boxShadow: `0 0 18px ${C.r}`}} /></span> to protect national security systems.
					</div>
					{[0.88, 0.95, 0.6].map((w, i) => <div key={i} style={{height: 14, width: `${w * 100}%`, background: 'rgba(255,255,255,.12)', borderRadius: 4, marginTop: 24}} />)}
					<div style={{position: 'absolute', right: 50, bottom: 46, padding: '10px 18px', border: `3px solid ${C.r}`, color: C.r, fontFamily: MONT, fontWeight: 900, fontSize: 30, letterSpacing: 4, transform: `rotate(-8deg) scale(${lerp(2, 1, eo(P(t, at + 3.4, 0.3)))})`, opacity: P(t, at + 3.4, 0.15)}}>URGENT</div>
				</Glass>
				<div style={{position: 'absolute', inset: 0, borderRadius: 22, background: `linear-gradient(${110 + t * 30}deg, transparent 40%, rgba(255,255,255,.08) 50%, transparent 60%)`}} />
			</div>
		</div>
	);
};
const VBars: React.FC<{t: number; at: number}> = ({t, at}) => {
	const k = eo(P(t, at, 0.6));
	const nq = eo(P(t, at + 0.7, 1.4)); const cy = eo(P(t, at + 4.4, 1.5));
	const H = 15; // px per %
	const base = 720;
	return (
		<AbsoluteFill style={{opacity: k}}>
			<div style={{position: 'absolute', top: 80, left: 0, right: 0, textAlign: 'center'}}>
				<Kicker color={C.s}>2 DEC 2026 → +24 DAYS</Kicker>
				<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 58, color: C.w, marginTop: 10}}>SIRF <span style={{color: C.au}}>24 DIN</span> MEIN</div>
			</div>
			<div style={{position: 'absolute', left: 300, right: 300, top: base, height: 2, background: 'rgba(234,236,239,.4)'}} />
			{[{x: 560, v: -2.55 * nq, col: C.r, n: 'NASDAQ-100'}, {x: 1160, v: 23.87 * cy, col: C.g, n: '15 CYBERSECURITY STOCKS'}].map((b, i) => {
				const h = Math.abs(b.v) * H; const up = b.v > 0;
				return (
					<div key={i}>
						<div style={{position: 'absolute', left: b.x, width: 200, top: up ? base - h : base + 2, height: h, background: up ? `linear-gradient(0deg, rgba(22,199,132,.4), ${C.g})` : `linear-gradient(180deg, rgba(255,42,60,.4), ${C.r})`, borderRadius: 8, boxShadow: `0 0 50px ${up ? 'rgba(22,199,132,.45)' : 'rgba(255,42,60,.35)'}`}} />
						{Math.abs(b.v) > 0.05 && <div style={{position: 'absolute', left: b.x - 100, width: 400, textAlign: 'center', top: up ? base - h - 90 : base + h + 16, fontFamily: MONO, fontWeight: 800, fontSize: 64, color: b.col, textShadow: `0 0 30px ${b.col}`}}>{b.v > 0 ? '+' : ''}{b.v.toFixed(2)}%</div>}
						<div style={{position: 'absolute', left: b.x - 150, width: 500, textAlign: 'center', top: up ? base + 24 : base - 64, fontFamily: SG, fontWeight: 700, fontSize: 30, color: C.w}}>{b.n}</div>
					</div>
				);
			})}
			<Source text="NASDAQ-100 index vs a basket of 15 cybersecurity stocks • 24 trading days" />
		</AbsoluteFill>
	);
};
const Card: React.FC<{t: number; at: number; x: number; rot: number; children: React.ReactNode; accent: string}> = ({t, at, x, rot, children, accent}) => {
	const k = eo(P(t, at, 0.6));
	return <div style={{position: 'absolute', left: x, top: 250, width: 720, transform: `perspective(1400px) rotateY(${rot * (1 - k * 0.6)}deg) translateY(${(1 - k) * 80}px)`, opacity: k}}><Glass accent={accent} style={{padding: '38px 44px'}}>{children}</Glass></div>;
};
export const S03: React.FC<{it: Item; t: number; f: number}> = ({it, t, f}) => {
	const l2 = LN('seg_03', 2), l4 = LN('seg_03', 4), l5 = LN('seg_03', 5), l6 = LN('seg_03', 6);
	const tHila = W('seg_03', 'hila');
	const docO = 1 - P(t, l2.s - 0.4, 0.4);
	const barsO = Math.min(P(t, l2.s - 0.3, 0.4), 1 - P(t, l4.s - 0.4, 0.4));
	const cardsO = P(t, l4.s - 0.3, 0.4) * (1 - P(t, it.e - 0.25, 0.25));
	const shake = t > tHila && t < tHila + 0.8 ? 1 - P(t, tHila, 0.8) : 0;
	return (
		<AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
			<AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(0,240,255,.12) 1.5px, transparent 1.5px)', backgroundSize: '44px 44px', opacity: 0.35, transform: `translateY(${-(t * 8) % 44}px)`}} />
			{docO > 0 && <AbsoluteFill style={{opacity: docO}}><Doc t={t} at={it.s + 0.1} f={f} shake={shake} />
				{t > tHila - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center'}}><GlitchText t={t} at={tHila - 0.2} d={0.45} style={{fontFamily: MONT, fontWeight: 900, fontSize: 62, color: C.w, letterSpacing: 3}}>POORA MARKET <span style={{color: C.r}}>HIL GAYA</span></GlitchText></div>}
				<Source text="NSA advisory, 2 Dec 2026 (as cited in script)" /></AbsoluteFill>}
			{barsO > 0 && <AbsoluteFill style={{opacity: barsO}}><VBars t={t} at={l2.s - 0.2} /></AbsoluteFill>}
			{cardsO > 0 && <AbsoluteFill style={{opacity: cardsO}}>
				<div style={{position: 'absolute', top: 100, left: 0, right: 0, textAlign: 'center'}}><Kicker color={C.r}>GLOBAL WARNINGS</Kicker></div>
				<Card t={t} at={l4.s} x={150} rot={18} accent="rgba(255,184,0,.5)">
					<div style={{display: 'flex', alignItems: 'center', gap: 16}}><div style={{width: 60, height: 40, display: 'flex', flexDirection: 'column', borderRadius: 4, overflow: 'hidden'}}><div style={{flex: 1, background: '#111'}} /><div style={{flex: 1, background: '#DD0000'}} /><div style={{flex: 1, background: '#FFCE00'}} /></div>
						<div><div style={{fontFamily: MONO, fontSize: 16, letterSpacing: 3, color: C.au}}>GERMANY • BSI</div><div style={{fontFamily: SG, fontSize: 22, color: C.s}}>Federal Office for Information Security</div></div></div>
					<div style={{marginTop: 26, display: 'inline-block', padding: '6px 14px', background: C.r, color: '#fff', fontFamily: MONT, fontWeight: 900, fontSize: 22, letterSpacing: 3, borderRadius: 6, opacity: 0.6 + 0.4 * Math.sin(t * 8)}}>⚠ URGENT WARNING</div>
					<div style={{marginTop: 18, fontFamily: SG, fontWeight: 600, fontSize: 36, color: C.w, lineHeight: 1.3}}>Cyber agency issues an urgent alert on quantum-era encryption risk.</div>
				</Card>
				<Card t={t} at={l5.s} x={1050} rot={-18} accent="rgba(255,255,255,.25)">
					<div style={{display: 'flex', alignItems: 'center', gap: 18}}><div style={{width: 72, height: 72, borderRadius: 36, background: 'linear-gradient(135deg,#333,#111)', border: '2px solid rgba(255,255,255,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 28, color: C.w}}>EM</div>
						<div><div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, color: C.w}}>Elon Musk</div><div style={{fontFamily: SG, fontSize: 22, color: C.s}}>on X</div></div>
						<div style={{marginLeft: 'auto', fontFamily: MONT, fontWeight: 900, fontSize: 44, color: C.w}}>𝕏</div></div>
					<div style={{marginTop: 26, fontFamily: SG, fontWeight: 500, fontSize: 38, color: C.w, lineHeight: 1.3}}>Old encryption protocols are <span style={{color: C.r}}>no longer safe.</span></div>
					<div style={{marginTop: 18, fontFamily: MONO, fontSize: 16, color: C.s, letterSpacing: 2}}>PARAPHRASED</div>
				</Card>
				{t > l6.s - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, bottom: 110, textAlign: 'center', opacity: pop(t, l6.s - 0.2)}}><div style={{display: 'inline-flex', alignItems: 'center', gap: 18, padding: '16px 34px', borderRadius: 14, border: '2px solid #2A4BFF', background: 'rgba(0,51,153,.25)', fontFamily: MONT, fontWeight: 800, fontSize: 40, color: C.w}}><span style={{color: '#FFCC00', fontSize: 34}}>★★★</span> EUROPEAN UNION</div></div>}
			</AbsoluteFill>}
			<Vignette k={0.6} />
			<Grain f={f} />
		</AbsoluteFill>
	);
};
