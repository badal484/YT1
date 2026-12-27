import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {C, MONT, SG, MONO, SZ} from './theme';
import {T, L, W, P, cl, eo, lerp, sp, rnd, norm, amp, END} from './time';

const glass: React.CSSProperties = {background: 'linear-gradient(160deg, rgba(20,24,32,.72), rgba(8,9,12,.78))', border: '1.5px solid rgba(234,236,239,.18)', borderRadius: 22, backdropFilter: 'blur(14px)', boxShadow: '0 30px 80px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.08)'};
const win = (t: number, a: number, b: number, fi = 0.25, fo = 0.25) => Math.min(P(t, a, fi), 1 - P(t, b - fo, fo));
const Glitch: React.FC<{t: number; at: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({t, at, dur = 0.3, children, style}) => {
	const g = t > at ? 1 - P(t, at, dur) : 0;
	const j = g > 0 ? (rnd(Math.floor(t * 60)) - 0.5) * 34 * g : 0;
	return <div style={{...style, transform: `${style?.transform || ''} translateX(${j}px)`, filter: g > 0 ? `drop-shadow(${-9 * g}px 0 0 ${C.r}) drop-shadow(${9 * g}px 0 0 ${C.cy})` : style?.filter}}>{children}</div>;
};
const Kicker: React.FC<{text: string; col: string; style?: React.CSSProperties}> = ({text, col, style}) => <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 7, color: col, textShadow: `0 0 18px ${col}`, ...style}}>{text}</div>;

// ---------------- SCENE 1 HUD ----------------
const HookHud: React.FC<{t: number}> = ({t}) => {
	const o1 = win(t, 0.2, T.open, 0.3, 0.2);
	const alert = t > T.pause1 && t < L[2].e + 0.15;
	const ap = sp(t, T.pause1 + 0.02, {damping: 11, stiffness: 260});
	return <>
		{o1 > 0 && <div style={{position: 'absolute', left: SZ.l, top: 236, opacity: o1}}>
			<Kicker text="UPI • SCAN TO PAY" col={C.cy} />
			<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 92, color: C.w, marginTop: 6, textShadow: `0 0 30px ${C.au}66`}}><span style={{color: C.au}}>₹20</span> KI CHAI</div>
		</div>}
		{t > T.open && t < T.pause1 && <div style={{position: 'absolute', left: SZ.l, top: 236, opacity: win(t, T.open + 0.2, T.pause1, 0.3, 0.15)}}>
			<Kicker text="PACKET • ENCRYPTED • OPEN INTERNET" col={C.cy} style={{fontSize: 24, letterSpacing: 4}} />
			{t > T.hacker && <Glitch t={t} at={T.hacker + 0.25}><div style={{marginTop: 14, display: 'inline-block', padding: '10px 20px', border: `3px solid ${C.r}`, borderRadius: 12, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.r, background: 'rgba(40,4,8,.6)'}}>INTERCEPT FAILED ✕</div></Glitch>}
		</div>}
		{alert && <>
			<AbsoluteFill style={{background: `radial-gradient(ellipse at center, rgba(255,42,60,${0.18 + 0.12 * Math.sin(t * 18)}), transparent 70%)`}} />
			<AbsoluteFill style={{border: `10px solid rgba(255,42,60,${0.5 + 0.4 * Math.sin(t * 18)})`, boxShadow: 'inset 0 0 120px rgba(255,42,60,.5)'}} />
			<Glitch t={t} at={T.pause1 + 0.02} dur={0.45} style={{position: 'absolute', left: SZ.l, width: SZ.r - SZ.l, top: 560, textAlign: 'center', transform: `scale(${lerp(1.6, 1, cl(ap))}) rotate(-3deg)`, opacity: cl(ap * 2)}}>
				<div style={{display: 'inline-block', padding: '22px 34px', border: `7px solid ${C.r}`, borderRadius: 18, background: 'rgba(30,3,6,.75)', boxShadow: `0 0 60px ${C.r}`}}>
					<div style={{fontFamily: MONO, fontWeight: 800, fontSize: 44, color: '#fff', letterSpacing: 6}}>DEC 2026 //</div>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 84, color: C.r, lineHeight: 1, textShadow: `0 0 30px ${C.r}`}}>CRITICAL<br />THREAT</div>
				</div>
			</Glitch>
			<div style={{position: 'absolute', left: SZ.l, top: 236, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: C.r, letterSpacing: 5, opacity: Math.sin(t * 12) > 0 ? 1 : 0.3}}>⚠ SYSTEM ALERT</div>
		</>}
	</>;
};

// ---------------- SCENE 2 HUD ----------------
const Eq: React.FC<{t: number}> = ({t}) => {
	const o = win(t, T.simple, T.taala, 0.3, 0.3);
	if (o <= 0) return null;
	const pP = sp(t, T.d300 - 0.05), pX = sp(t, T.mult - 0.05), pN = sp(t, T.d600 - 0.05, {damping: 11, stiffness: 220});
	const big = (c: string, p: number, txt: string, sub?: string) => <div style={{textAlign: 'center', opacity: cl(p * 2), transform: `translateY(${(1 - p) * 30}px) scale(${0.8 + 0.2 * p})`}}>
		<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 112, lineHeight: 1, color: c, textShadow: `0 0 34px ${c}`}}>{txt}</div>
		{sub && <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 20, color: c, letterSpacing: 3, marginTop: 6}}>{sub}</div>}</div>;
	return <div style={{position: 'absolute', left: SZ.l, width: SZ.r - SZ.l, top: 226, opacity: o}}>
		<Kicker text={t < T.d300 ? 'SIMPLE MATH' : 'RSA ENCRYPTION'} col={C.au} style={{textAlign: 'center'}} />
		<div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 22, marginTop: 16}}>
			{big(C.au, pP, 'P', '300-DIGIT')}{big(C.w, pX, '×')}{big(C.au, pP, 'Q', '300-DIGIT')}{big(C.w, pN, '=')}{big(C.cy, pN, 'N', '600-DIGIT')}
		</div>
		{t > T.duniya - 0.1 && <div style={{textAlign: 'center', marginTop: 18, opacity: cl(sp(t, T.duniya - 0.1) * 2)}}><span style={{...glass, padding: '10px 22px', display: 'inline-block', fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.cy, letterSpacing: 3}}>N = PUBLIC • POORI DUNIYA KO</span></div>}
		{t > T.lock - 0.05 && <div style={{textAlign: 'center', marginTop: 14}}><span style={{display: 'inline-block', padding: '10px 22px', borderRadius: 14, background: C.au, color: '#111', fontFamily: MONT, fontWeight: 900, fontSize: 36, transform: `scale(${sp(t, T.lock - 0.05, {damping: 10, stiffness: 300})})`, boxShadow: `0 0 40px ${C.au}`}}>🔒 ₹20 PAYMENT LOCKED</span></div>}
	</div>;
};
const Terminal: React.FC<{t: number}> = ({t}) => {
	const o = win(t, T.taala - 0.05, T.s2end, 0.3, 0.25);
	if (o <= 0) return null;
	const lines = ['> target: N (600-digit)', '> mode: brute-force factorization', '> N ÷ ??? = P × Q', '> trying candidates...'];
	const n = Math.floor(P(t, T.taala, 2.4) * lines.join('').length);
	let acc = 0;
	const c = P(t, T.jismein, 1.2);
	const yrs = c < 0.33 ? '100 YRS' : c < 0.66 ? '10,000 YRS' : '1,000,000+ YEARS';
	const den = t > T.lakhon + 0.5;
	const dp = sp(t, T.lakhon + 0.5, {damping: 11, stiffness: 240});
	return <div style={{position: 'absolute', left: SZ.l, width: SZ.r - SZ.l, top: 226, opacity: o}}>
		<div style={{...glass, border: `2px solid ${C.r}88`, background: 'rgba(28,4,8,.78)', padding: '24px 28px', transform: 'perspective(1200px) rotateX(8deg) rotateY(-6deg)'}}>
			<div style={{display: 'flex', gap: 10, marginBottom: 14}}>{[C.r, '#555', '#555'].map((c, i) => <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}<div style={{fontFamily: MONO, fontSize: 20, color: C.r, marginLeft: 12, letterSpacing: 3}}>HACKER_TERMINAL</div></div>
			{lines.map((l, i) => { const s = l.slice(0, Math.max(0, n - acc)); acc += l.length; return <div key={i} style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: i === 2 ? '#fff' : C.r, lineHeight: 1.45, minHeight: 46}}>{s}{s.length > 0 && s.length < l.length && <span style={{color: '#fff'}}>█</span>}</div>; })}
			<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: 'rgba(255,42,60,.7)', marginTop: 6}}>{Array.from({length: 3}).map((_, i) => <div key={i}>{Array.from({length: 26}).map((_, j) => Math.floor(rnd(Math.floor(t * 20) * 7 + i * 31 + j) * 10)).join('')}</div>)}</div>
		</div>
		{t > T.jismein - 0.05 && <div style={{textAlign: 'center', marginTop: 34}}>
			<div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, color: C.s, letterSpacing: 5}}>TIME TO CRACK</div>
			<Glitch t={t} at={T.lakhon} dur={0.3}><div style={{fontFamily: MONT, fontWeight: 900, fontSize: c > 0.66 ? 92 : 104, color: c > 0.66 ? C.au : '#fff', textShadow: `0 0 34px ${c > 0.66 ? C.au : C.cy}`, lineHeight: 1.05}}>{yrs}</div></Glitch>
		</div>}
		{den && <div style={{textAlign: 'center', marginTop: 26, transform: `scale(${lerp(1.5, 1, cl(dp))})`, opacity: cl(dp * 2)}}>
			<span style={{display: 'inline-block', padding: '16px 28px', border: `6px solid ${C.r}`, borderRadius: 16, fontFamily: MONT, fontWeight: 900, fontSize: 56, color: C.r, background: 'rgba(30,3,6,.8)', boxShadow: `0 0 50px ${C.r}`, letterSpacing: 1}}>ACCESS DENIED<br /><span style={{fontFamily: MONO, fontSize: 32, color: '#fff', letterSpacing: 6}}>// LOCKED</span></span>
		</div>}
	</div>;
};

// ---------------- SCENE 3 HUD ----------------
const QuantumHud: React.FC<{t: number}> = ({t}) => {
	const o = win(t, T.future - 0.1, T.bologe + 0.2, 0.3, 0.25);
	const tm = t < T.minutes ? null : t < T.tod ? `00:${String(Math.floor(rnd(Math.floor(t * 30)) * 60)).padStart(2, '0')}:${String(Math.floor(rnd(Math.floor(t * 30) + 1) * 60)).padStart(2, '0')}` : '00:02:14';
	return <>
		{t > T.twist && t < T.future && <AbsoluteFill style={{background: `rgba(0,0,0,${0.6 * (1 - P(t, T.future - 0.2, 0.4))})`}} />}
		{o > 0 && <div style={{position: 'absolute', left: SZ.l, width: SZ.r - SZ.l, top: 960, textAlign: 'center', opacity: o}}>
			<Kicker text="QUANTUM COMPUTER" col={C.cy} />
			{tm && <Glitch t={t} at={T.tod} dur={0.35}><div style={{display: 'inline-block', marginTop: 10, padding: '6px 26px', borderRadius: 20, background: 'rgba(4,10,14,.72)', border: '1.5px solid rgba(0,240,255,.35)', fontFamily: MONO, fontWeight: 800, fontSize: 96, color: t > T.tod ? C.cy : '#fff', textShadow: `0 0 36px ${C.cy}`}}>{tm}</div>
				{t > T.tod && <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 50, color: C.cy, letterSpacing: 4, textShadow: `0 0 26px ${C.cy}`}}>MINUTES MEIN!</div>}</Glitch>}
		</div>}
		{t > T.bologe - 0.05 && t < T.nsaLine && <div style={{position: 'absolute', left: SZ.l + 20, width: SZ.r - SZ.l - 40, top: 760, opacity: win(t, T.bologe - 0.05, T.nsaLine - 0.1, 0.3, 0.2), transform: `translateY(${(1 - sp(t, T.bologe)) * 40}px) rotate(-2deg)`}}>
			<div style={{...glass, padding: '26px 30px'}}>
				<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 90, color: C.cy, lineHeight: 0.6}}>“</div>
				<div style={{fontFamily: SG, fontWeight: 700, fontSize: 52, color: C.w, lineHeight: 1.15}}>Quantum computer toh abhi bana hi nahi!</div>
				{t > T.nahi + 0.2 && <div style={{marginTop: 14, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.au, letterSpacing: 3, opacity: cl(sp(t, T.nahi + 0.2) * 2)}}>→ PAR HACKERS KO FARAK NAHI PADTA</div>}
			</div>
		</div>}
	</>;
};
const DocHud: React.FC<{t: number}> = ({t}) => {
	const a = T.nsaLine - 0.1, b = T.matlab - 0.1;
	const o = win(t, a, b, 0.3, 0.25);
	if (o <= 0) return null;
	const p = sp(t, a, {damping: 16, stiffness: 120});
	const hl = eo(P(t, T.harvest - 0.05, 0.6)), hl2 = eo(P(t, T.decrypt - 0.05, 0.5));
	const st = t > T.nsa - 0.05 ? sp(t, T.nsa - 0.05, {damping: 11, stiffness: 260}) : 0;
	return <div style={{position: 'absolute', inset: 0, opacity: o}}>
		<div style={{position: 'absolute', left: SZ.l + 5, top: 250, width: 860, height: 560, borderRadius: 24, overflow: 'hidden', transform: `perspective(1500px) rotateX(${lerp(40, 10, p)}deg) rotateY(${-12 + Math.sin(t * 0.8) * 3}deg) translateY(${(1 - p) * 140}px)`, boxShadow: '0 60px 140px rgba(0,0,0,.85), 0 0 0 2px rgba(234,236,239,.18), 0 0 60px rgba(255,42,60,.25)'}}>
			<Sequence from={Math.round(a * 30)} durationInFrames={Math.round((b - a + 0.5) * 30)} layout="none"><OffthreadVideo src={staticFile('clips/nsa_card.mp4')} muted style={{width: 860, height: 560, objectFit: 'cover', objectPosition: '0 0', filter: 'contrast(1.1) brightness(1.05)'}} /></Sequence>
			<AbsoluteFill style={{background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,.10) 45%, transparent 60%)', transform: `translateX(${lerp(-900, 900, (t * 0.4) % 1)}px)`}} />
		</div>
		{st > 0 && <div style={{position: 'absolute', left: 300, top: 760, transform: `rotate(-6deg) scale(${lerp(2.2, 1, cl(st))})`, opacity: cl(st * 2), padding: '12px 24px', border: `7px solid ${C.r}`, borderRadius: 14, background: 'rgba(30,3,6,.7)', boxShadow: `0 0 40px ${C.r}`}}>
			<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: C.r, lineHeight: 1}}>2 DEC 2026</div><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, color: '#fff', letterSpacing: 4}}>US NSA WARNING</div></div>}
		{t > T.harvest - 0.1 && <div style={{position: 'absolute', left: SZ.l, width: SZ.r - SZ.l, top: 960, textAlign: 'center'}}>
			{[['HARVEST NOW,', hl], ['DECRYPT LATER', hl2]].map(([tx, h], i) => <div key={i} style={{position: 'relative', display: 'inline-block', margin: '4px 0', opacity: cl((h as number) * 3)}}>
				<div style={{position: 'absolute', left: -10, right: -10, top: 8, bottom: 4, background: C.r, transform: `scaleX(${h})`, transformOrigin: '0 50%', boxShadow: `0 0 40px ${C.r}`, borderRadius: 6}} />
				<div style={{position: 'relative', fontFamily: MONT, fontWeight: 900, fontSize: 84, color: '#fff', letterSpacing: -1}}>{tx as string}</div>
			</div>)}
		</div>}
	</div>;
};
const VaultHud: React.FC<{t: number}> = ({t}) => {
	const o = win(t, T.matlab, T.s3end, 0.3, 0.2);
	if (o <= 0) return null;
	const fut = t > T.ten;
	const yr = !fut ? 2026 : Math.round(lerp(2026, 2036, eo(P(t, T.ten, 0.9))));
	return <div style={{position: 'absolute', left: SZ.l, width: SZ.r - SZ.l, top: 230, opacity: o, textAlign: 'center'}}>
		<Kicker text={fut ? 'TIME WARP' : 'AAJ • DATA HARVESTING'} col={fut ? C.cy : C.r} />
		<div style={{fontFamily: MONO, fontWeight: 800, fontSize: 120, color: fut ? C.cy : '#fff', textShadow: `0 0 40px ${fut ? C.cy : C.r}`, lineHeight: 1.1}}>{yr}</div>
		{fut && <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 52, color: C.r, textShadow: `0 0 26px ${C.r}`, opacity: cl(sp(t, T.ten) * 2)}}>+10 SAAL BAAD</div>}
		{t > T.khol && <Glitch t={t} at={T.khol} dur={0.4}><div style={{marginTop: 16, display: 'inline-block', padding: '12px 24px', border: `5px solid ${C.r}`, borderRadius: 14, fontFamily: MONO, fontWeight: 800, fontSize: 38, color: '#fff', background: 'rgba(255,42,60,.85)', boxShadow: `0 0 50px ${C.r}`}}>DECRYPTED // EXPOSED</div></Glitch>}
	</div>;
};

// ---------------- SCENE 4 HUD ----------------
const FP = ['M50 12c-16 0-28 11-30 26', 'M80 38c-2-15-14-26-30-26', 'M28 60c0-15 9-26 22-26s22 11 22 26', 'M36 78c-1-6-1-12 0-18 1-9 7-15 14-15s13 6 14 15c1 8 0 16-2 23', 'M44 92c-2-9-3-19-2-29 0-5 4-9 8-9s8 4 8 9c1 9 0 18-2 27', 'M50 63c0 12-1 24-4 34', 'M20 50c-1 8 0 17 3 25', 'M80 52c1 9 0 18-3 27'];
const BioHud: React.FC<{t: number}> = ({t}) => {
	const o = win(t, T.s3end, T.pause2 + 0.05, 0.3, 0.15);
	if (o <= 0) return null;
	const br = t > T.badal ? P(t, T.badal, 0.6) : 0;
	const reset = t > T.badal + 0.55;
	const nd = reset ? Math.min(8, Math.floor((t - T.badal - 0.55) * 22)) : 8;
	const scan = (t * 0.8) % 1;
	const fpOn = sp(t, T.medical - 0.1);
	const warn = t > T.wahi - 0.05;
	return <div style={{position: 'absolute', left: SZ.l, width: SZ.r - SZ.l, top: 226, opacity: o}}>
		<Kicker text="BIOMETRIC REALITY CHECK" col={C.w} style={{textAlign: 'center', fontSize: 24}} />
		<div style={{...glass, marginTop: 20, padding: '22px 26px', display: 'flex', alignItems: 'center', gap: 20}}>
			<div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, color: C.s, width: 200}}>PASSWORD</div>
			<div style={{flex: 1, height: 70, borderRadius: 14, border: `2px solid ${reset ? C.g : C.w}66`, display: 'flex', alignItems: 'center', padding: '0 18px', gap: 12, position: 'relative'}}>
				{Array.from({length: 8}).map((_, i) => <div key={i} style={{width: 26, height: 26, borderRadius: 13, background: reset ? C.g : C.w, opacity: reset ? (i < nd ? 1 : 0) : 1 - br, transform: reset ? undefined : `translate(${br * (rnd(i) - 0.5) * 300}px, ${br * br * 400 * rnd(i + 2)}px) rotate(${br * 300}deg)`, boxShadow: `0 0 14px ${reset ? C.g : C.w}`}} />)}
			</div>
			<div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, color: reset ? C.g : C.s, width: 120, textAlign: 'right'}}>{reset ? 'RESET ✓' : t > T.password ? '••••' : ''}</div>
		</div>
		<div style={{display: 'flex', gap: 24, marginTop: 26, opacity: cl(fpOn * 2), transform: `translateY(${(1 - fpOn) * 40}px)`}}>
			<div style={{...glass, flex: 1, height: 430, position: 'relative', overflow: 'hidden', border: `2px solid ${warn ? C.r : C.w}55`}}>
				<svg viewBox="0 0 100 110" width="300" height="330" style={{position: 'absolute', left: 60, top: 40}}>{FP.map((d, i) => <path key={i} d={d} fill="none" stroke={warn ? C.r : C.cy} strokeWidth={2.6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 4px ${warn ? C.r : C.cy})`}} />)}</svg>
				<div style={{position: 'absolute', left: 0, right: 0, top: 30 + scan * 360, height: 4, background: warn ? C.r : C.cy, boxShadow: `0 0 24px ${warn ? C.r : C.cy}`}} />
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 24, color: warn ? C.r : C.cy, letterSpacing: 3}}>FINGERPRINT</div>
			</div>
			<div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 18}}>
				{[['MEDICAL DATA', T.medical], ['BIOMETRIC', T.biometric], ['SECRETS', T.secrets]].map(([k, at], i) => { const p = sp(t, (at as number) - 0.05); return (
					<div key={i} style={{...glass, padding: '22px 22px', opacity: cl(p * 2), transform: `translateX(${(1 - p) * 60}px)`, border: `2px solid ${warn ? C.r : C.w}55`}}>
						<div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, color: warn ? C.r : C.w, letterSpacing: 2}}>{k as string}</div>
						<div style={{fontFamily: MONO, fontSize: 20, color: C.s, marginTop: 6}}>{warn ? 'PERMANENT' : 'STORED • ENCRYPTED'}</div>
					</div>); })}
			</div>
		</div>
		{warn && <Glitch t={t} at={T.wahi} dur={0.35} style={{textAlign: 'center', marginTop: 26}}>
			<span style={{display: 'inline-block', padding: '14px 28px', borderRadius: 16, background: C.r, fontFamily: MONT, fontWeight: 900, fontSize: 52, color: '#fff', boxShadow: `0 0 50px ${C.r}`, transform: `scale(${sp(t, T.wahi - 0.05, {damping: 10, stiffness: 260})})`}}>⚠ CANNOT BE CHANGED</span>
		</Glitch>}
	</div>;
};
const Finale: React.FC<{t: number}> = ({t}) => {
	if (t < T.pause2) return null;
	const l1 = sp(t, T.isliye), l2 = sp(t, T.isliye + 1.05), l3 = sp(t, T.pq - 0.05, {damping: 12, stiffness: 160});
	const fade = 1 - P(t, END - 0.35, 0.35);
	return <div style={{position: 'absolute', left: SZ.l, width: SZ.r - SZ.l, top: 1080, textAlign: 'center', opacity: fade}}>
		<div style={{fontFamily: MONT, fontWeight: 800, fontSize: 46, color: C.w, opacity: cl(l1 * 2), transform: `translateY(${(1 - l1) * 30}px)`, letterSpacing: 1}}>PASSWORDS BADAL SAKTE HO...</div>
		<div style={{fontFamily: MONT, fontWeight: 800, fontSize: 40, color: C.r, opacity: cl(l2 * 2), transform: `translateY(${(1 - l2) * 30}px)`, marginTop: 10}}>PAR SECRETS AUR BIOMETRICS NAHI.</div>
		<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 84, lineHeight: 1, marginTop: 34, opacity: cl(l3 * 2), transform: `scale(${lerp(1.3, 1, cl(l3))})`, background: `linear-gradient(180deg, #c8fff0, ${C.g})`, WebkitBackgroundClip: 'text', color: 'transparent', filter: `drop-shadow(0 0 ${24 + 20 * amp(t)}px ${C.g}aa)`}}>POST-QUANTUM<br />SHIFT HAS BEGUN.</div>
	</div>;
};

// ---------------- captions ----------------
const HOT: [RegExp, string][] = [[/^(₹20|chai|upi)$/, C.au], [/^(300-digit|600-digit)$/, C.cy], [/^(lakhon|saal)$/, C.au], [/^(quantum|computer|minutes)$/, C.cy], [/^(nsa|harvest|now|decrypt|later|10|hacker|hackers|tod)$/, C.r], [/^(post-quantum|locks)$/, C.g], [/^(2026|december)$/, C.r]];
type G = {s: number; e: number; ws: {w: string; s: number; k: string; line: number}[]};
const GROUPS: G[] = (() => {
	const out: G[] = [];
	for (const ln of L) {
		const ws = W.filter((w) => w.line === ln.i); let cur: any[] = [];
		const push = () => { if (cur.length) out.push({s: cur[0].s, e: 0, ws: cur}); cur = []; };
		ws.forEach((w, j) => {
			const raw = w.w.replace(/["“”—]/g, ''); const k = norm(raw);
			cur.push({w: raw.replace(/[,.!?:;]+$/, ''), s: w.s, k, line: ln.i});
			const len = cur.map((x) => x.w).join(' ').length;
			if (cur.length >= 3 || /[,.!?:]$/.test(raw) || len > 14 || j === ws.length - 1) push();
		});
	}
	out.forEach((g, i) => { const nx = out[i + 1]; const last = W.find((w) => w.s === g.ws[g.ws.length - 1].s)!; g.e = nx && nx.s - last.e < 0.5 ? nx.s : last.e + 0.25; });
	return out;
})();
const Captions: React.FC<{t: number}> = ({t}) => {
	if (t >= T.pause2) return null;
	const g = GROUPS.find((x) => t >= x.s - 0.03 && t < x.e); if (!g) return null;
	const pin = sp(t, g.s - 0.03, {damping: 13, stiffness: 260});
	return <div style={{position: 'absolute', left: SZ.l, width: SZ.r - SZ.l, top: 1290, display: 'flex', justifyContent: 'center'}}>
		<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 16px', padding: '14px 28px', borderRadius: 24, background: 'rgba(7,8,11,.55)', backdropFilter: 'blur(10px)', boxShadow: '0 0 40px rgba(0,0,0,.6)', border: '1px solid rgba(255,255,255,.08)', transform: `translateY(${(1 - pin) * 24}px) scale(${0.92 + 0.08 * pin})`, opacity: cl(pin * 1.6)}}>
			{g.ws.map((w, i) => {
				const on = t >= w.s - 0.02; const col = HOT.find(([re]) => re.test(w.k))?.[1];
				const pop = col && on ? 1 + 0.1 * (1 - P(t, w.s + 0.12, 0.22)) * cl((t - w.s + 0.02) / 0.06) : 1;
				return <span key={i} style={{fontFamily: MONT, fontWeight: 900, fontSize: 70, lineHeight: 1.08, letterSpacing: -1, textTransform: 'uppercase', display: 'inline-block', color: on ? (col || '#fff') : 'rgba(255,255,255,.45)', transform: `scale(${pop})`, textShadow: `0 5px 0 rgba(0,0,0,.7)${col && on ? `, 0 0 28px ${col}aa` : ''}`}}>{w.w}</span>;
			})}
		</div>
	</div>;
};

export const Hud: React.FC<{t: number}> = ({t}) => (
	<AbsoluteFill>
		<HookHud t={t} /><Eq t={t} /><Terminal t={t} /><QuantumHud t={t} /><DocHud t={t} /><VaultHud t={t} /><BioHud t={t} /><Finale t={t} />
		<Captions t={t} />
	</AbsoluteFill>
);
