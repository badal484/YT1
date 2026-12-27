import React from 'react';
import {AbsoluteFill} from 'remotion';
import {LN, WL, P, cl, eo, eio, lerp, rnd} from './time';
import {C, MONT, MONO, SG, GlitchText, Kicker, Glass, pop} from './ui';
import {Lock, Key, Phone, Hacker, Head, Chip, vis, digits} from './kit';
import {Logo} from './Logo';
const S = 'seg_05'; const L = (i: number) => LN(S, i).s; const w = (i: number, x: string, n = 0) => WL(S, i, x, n);
/* E: one-way math (28-29) */
export const Em: React.FC<{t: number}> = ({t}) => {
	const easy = w(29, 'ek') ; const hard = w(29, 'ulta');
	return (
		<AbsoluteFill>
			<Head t={t} at={L(28)} out={L(29)} top={380} size={150} color={C.au} text="MATH." sub="KI WAJAH SE" />
			{t > L(29) - 0.3 && <AbsoluteFill style={{opacity: pop(t, L(29) - 0.3)}}>
				<Head t={t} at={L(29)} top={120} size={50} text="KUCH AJEEB SE SAWAAL" />
				<div style={{position: 'absolute', left: 260, top: 380, width: 1400}}>
					<div style={{display: 'flex', alignItems: 'center', gap: 30, opacity: pop(t, easy)}}>
						<div style={{fontFamily: MONO, fontSize: 40, color: C.w, width: 260}}>A × B</div>
						<div style={{height: 8, width: 700 * eo(P(t, easy, 0.6)), background: C.g, borderRadius: 4, boxShadow: `0 0 20px ${C.g}`}} />
						<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 44, color: C.g}}>EASY ✓</div>
					</div>
					<div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 140, opacity: pop(t, hard)}}>
						<div style={{fontFamily: MONO, fontSize: 40, color: C.w, width: 260}}>? ← N</div>
						<div style={{height: 8, width: 700 * Math.min(0.42, eo(P(t, hard, 2)) * 0.42), background: C.r, borderRadius: 4, boxShadow: `0 0 20px ${C.r}`}} />
						<div style={{width: 700 * 0.58 * (1 - Math.min(1, eo(P(t, hard, 2)))), }} />
						<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 44, color: C.r, marginLeft: 280}}>NAMUMKIN ✕</div>
					</div>
				</div>
			</AbsoluteFill>}
		</AbsoluteFill>
	);
};
/* F: RSA P x Q = N (30-38) */
const Stream: React.FC<{t: number; at: number; n: number; seed: number; color: string; w: number; size?: number; lines?: number}> = ({t, at, n, seed, color, w: W, size = 22, lines = 6}) => {
	const shown = Math.floor(n * eo(P(t, at, 1.6))); const str = digits(n, seed).slice(0, shown); const per = Math.ceil(n / lines);
	return <div style={{width: W, fontFamily: MONO, fontSize: size, lineHeight: 1.35, color, wordBreak: 'break-all', textShadow: `0 0 12px ${color}`}}>{Array.from({length: lines}).map((_, i) => <div key={i}>{str.slice(i * per, (i + 1) * per)}</div>)}</div>;
};
export const F: React.FC<{t: number; f: number}> = ({t, f}) => {
	const pq = vis(t, L(30), L(36)); const rev = vis(t, L(36), L(39));
	const mul = w(33, 'multiply'); const nAt = w(35, 'n') - 0.2;
	const merge = eo(P(t, mul, 1.2));
	return (
		<AbsoluteFill>
			{pq > 0 && <AbsoluteFill style={{opacity: pq}}>
				<Head t={t} at={L(30)} top={70} size={50} text={<>DO BAHUT BADE <span style={{color: C.au}}>PRIME NUMBERS</span></>} />
				{[{x: lerp(140, 560, merge), lab: 'P', at: w(31, 'p'), seed: 1}, {x: lerp(1060, 640, merge), lab: 'Q', at: w(31, 'q'), seed: 2}].map((s, i) => (
					<div key={i} style={{position: 'absolute', left: s.x, top: 220, width: 720, opacity: pop(t, s.at - 0.2) * (1 - merge * 0.85) * (1 - P(t, nAt - 0.2, 0.3))}}>
						<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 90, color: C.au}}>{s.lab}</div>
						<Stream t={t} at={s.at} n={300} seed={s.seed} color={C.au} w={720} />
						<div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 4, color: C.s, marginTop: 14, opacity: pop(t, w(32, '300'))}}>300 DIGITS</div>
					</div>
				))}
				{t > mul && <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 120, color: C.w, opacity: pop(t, mul) * (1 - P(t, nAt, 0.4))}}>P × Q</div>}
				{t > mul + 0.6 && <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', opacity: pop(t, mul + 0.6) * (1 - P(t, nAt, 0.4))}}><Chip color={C.g}>1 SECOND ✓</Chip></div>}
				{t > nAt && <div style={{position: 'absolute', left: 260, top: 230, width: 1400, opacity: pop(t, nAt)}}>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 80, color: C.cy, textAlign: 'center'}}>N = P × Q</div>
					<div style={{marginTop: 20, padding: 30, borderRadius: 20, border: `2px solid ${C.cy}`, background: 'linear-gradient(135deg, rgba(0,240,255,.12), rgba(0,240,255,.02))', boxShadow: `0 0 60px rgba(0,240,255,.25), inset 0 0 40px rgba(0,240,255,.1)`}}>
						<Stream t={t} at={nAt} n={600} seed={9} color={C.cy} w={1340} size={21} lines={10} />
					</div>
					<div style={{textAlign: 'center', fontFamily: MONO, fontSize: 26, letterSpacing: 6, color: C.w, marginTop: 18}}>600-DIGIT NUMBER</div>
				</div>}
			</AbsoluteFill>}
			{rev > 0 && <AbsoluteFill style={{opacity: rev}}>
				<Head t={t} at={L(36)} top={80} size={50} text={<>AB ULTA: <span style={{color: C.cy}}>N</span> → <span style={{color: C.au}}>P, Q = ?</span></>} />
				<div style={{position: 'absolute', left: 560, top: 260, width: 800, height: 440, borderRadius: 24, border: '2px solid rgba(255,255,255,.2)', background: 'rgba(12,14,19,.92)', overflow: 'hidden'}}>
					<div style={{padding: '24px 30px', fontFamily: MONO, fontSize: 20, color: C.s, letterSpacing: 3}}>SUPERCOMPUTER • FACTORING N…</div>
					{Array.from({length: 9}).map((_, i) => <div key={i} style={{paddingLeft: 30, fontFamily: MONO, fontSize: 22, color: i === 8 ? C.r : 'rgba(234,236,239,.55)', lineHeight: 1.6}}>{i === 8 ? `✕ no factor found … ${Math.floor((t * 977) % 1e6)}` : `try ${digits(18, Math.floor(t * 10) + i)}… ✕`}</div>)}
					<div style={{position: 'absolute', left: 0, bottom: 0, height: 10, width: `${(0.02 + 0.01 * Math.sin(t)) * 100}%`, background: C.r}} />
				</div>
				{t > w(38, 'lakhon') - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', opacity: pop(t, w(38, 'lakhon') - 0.2)}}>
					<GlitchText t={t} at={w(38, 'lakhon') - 0.2} style={{fontFamily: MONT, fontWeight: 900, fontSize: 110, color: C.r, textShadow: '0 0 50px rgba(255,42,60,.5)'}}>LAKHON SAAL</GlitchText>
					<div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 8, color: C.s}}>MILLIONS OF YEARS // LOCKED</div></div>}
			</AbsoluteFill>}
		</AbsoluteFill>
	);
};
/* G: RSA in UPI (39-59) */
export const G: React.FC<{t: number; f: number}> = ({t, f}) => {
	const a = vis(t, L(39), L(43)); const b = vis(t, L(43), L(49)); const c = vis(t, L(49), L(53)); const d = vis(t, L(53), L(58)); const e = vis(t, L(58), L(60));
	const globe = Array.from({length: 36}, (_, i) => ({a: (i / 36) * Math.PI * 2, r: 300 + rnd(i) * 140}));
	return (
		<AbsoluteFill>
			{a > 0 && <AbsoluteFill style={{opacity: a}}>
				<Head t={t} at={L(39)} top={80} size={50} text={<>YAHI MATH <span style={{color: C.g}}>AAPKE UPI</span> KE PEECHE</>} />
				<div style={{position: 'absolute', left: 660, top: 260}}><svg width="600" height="520" viewBox="0 0 24 24" opacity=".9"><path d="M3 9 12 4l9 5H3zM5 10v7M9 10v7M15 10v7M19 10v7M3 19h18" stroke="rgba(234,236,239,.25)" strokeWidth=".5" fill="none" /></svg></div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 450, display: 'flex', justifyContent: 'center', gap: 60}}>
					{['P', 'Q'].map((x, i) => <div key={x} style={{width: 200, height: 200, borderRadius: 30, border: `3px solid ${C.au}`, background: 'rgba(255,184,0,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 110, color: C.au, opacity: pop(t, w(39, x.toLowerCase()) - 0.1), boxShadow: '0 0 40px rgba(255,184,0,.3)'}}>{x}</div>)}
				</div>
				{t > L(40) && <div style={{position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', opacity: pop(t, L(40))}}><div style={{display: 'inline-flex', alignItems: 'center', gap: 24}}><Key size={120} /><span style={{fontFamily: MONT, fontWeight: 900, fontSize: 50, color: C.w}}>SECRET CHAABI</span></div></div>}
				{t > L(41) && <Head t={t} at={L(41)} top={870} size={40} color={C.r} text="KISI KO NAHI BATATA — NA AAPKO, NA CHAIWALE KO" />}
			</AbsoluteFill>}
			{b > 0 && <AbsoluteFill style={{opacity: b}}>
				<Head t={t} at={L(43)} top={80} size={52} text={<><span style={{color: C.au}}>P × Q</span> = <span style={{color: C.cy}}>N</span> → POORI DUNIYA KO</>} />
				{globe.map((g, i) => {const k = eo(P(t, L(44) + i * 0.03, 0.8)); const x = 960 + Math.cos(g.a + t * 0.1) * g.r * k, y = 560 + Math.sin(g.a + t * 0.1) * g.r * 0.6 * k; return <div key={i} style={{position: 'absolute', left: x - 22, top: y - 26, opacity: k}}><Lock size={44} open={1} color={C.cy} /></div>;})}
				<div style={{position: 'absolute', left: 860, top: 470, width: 200, height: 200, borderRadius: 100, border: `3px solid ${C.cy}`, background: 'rgba(0,240,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 110, color: C.cy, boxShadow: `0 0 60px ${C.cy}55`}}>N</div>
				{t > L(45) && <Head t={t} at={L(45)} top={880} size={54} text={<>N = <span style={{color: C.cy}}>KHULA TAALA</span></>} out={L(46)} />}
				{t > L(46) && <div style={{position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', justifyContent: 'center', gap: 40, opacity: pop(t, L(46))}}>
					<Chip color={C.g}>N → LOCK ✓</Chip><Chip color={C.r} style={{opacity: pop(t, w(46, 'unlock'))}}>N → UNLOCK ✕</Chip>
				</div>}
				{t > L(47) && <Head t={t} at={L(47)} top={190} size={40} color={C.au} text="UNLOCK = SIRF ASLI P AUR Q SE" />}
			</AbsoluteFill>}
			{c > 0 && <AbsoluteFill style={{opacity: c}}>
				<div style={{position: 'absolute', left: 260, top: 330}}><Hacker size={300} /></div>
				<div style={{position: 'absolute', left: 700, top: 300, display: 'flex', flexDirection: 'column', gap: 26}}>
					<Chip color={C.g} style={{opacity: pop(t, w(49, 'box'))}}>✓ BOX</Chip>
					<Chip color={C.g} style={{opacity: pop(t, w(49, 'public'))}}>✓ PUBLIC N</Chip>
					<Chip color={C.r} style={{opacity: pop(t, L(50))}}>✕ TAALA NAHI KHULEGA</Chip>
				</div>
				<div style={{position: 'absolute', left: 1220, top: 300, width: 520, opacity: pop(t, L(51))}}>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 64, color: C.w}}>N → <span style={{color: C.au}}>P, Q</span></div>
					<div style={{marginTop: 30, fontFamily: MONT, fontWeight: 900, fontSize: 90, color: C.r, opacity: pop(t, L(52))}}>LAKHON<br />SAAL</div>
				</div>
			</AbsoluteFill>}
			{d > 0 && <AbsoluteFill style={{opacity: d}}>
				<Head t={t} at={L(53)} top={100} size={60} text={<>KITNI <span style={{color: C.au}}>KAMAAL</span> KI CHEEZ HAI</>} />
				<div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', gap: 50}}>
					{[[L(54), 'ANJAAN CHAIWALA'], [L(55), 'ANJAAN BANK'], [L(56), 'NO PASSWORD SHARED']].map(([at, s], i) => <Glass key={i} style={{width: 440, padding: 40, opacity: pop(t, at as number), transform: `translateY(${(1 - pop(t, at as number)) * 40}px)`}}><div style={{fontFamily: MONT, fontWeight: 900, fontSize: 80, color: C.g}}>✓</div><div style={{fontFamily: SG, fontWeight: 700, fontSize: 36, color: C.w}}>{s}</div></Glass>)}
				</div>
				{t > w(56, 'taala') && <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', justifyContent: 'center', gap: 70, alignItems: 'center', opacity: pop(t, w(56, 'taala'))}}>
					<div style={{display: 'flex', alignItems: 'center', gap: 20}}><Lock size={70} open={1} color={C.cy} /><span style={{fontFamily: SG, fontWeight: 700, fontSize: 34, color: C.w}}>Taala → poori duniya</span></div>
					<div style={{display: 'flex', alignItems: 'center', gap: 20, opacity: pop(t, L(57))}}><Key size={110} /><span style={{fontFamily: SG, fontWeight: 700, fontSize: 34, color: C.w}}>Chaabi → kabhi bahar nahi</span></div>
				</div>}
			</AbsoluteFill>}
			{e > 0 && <AbsoluteFill style={{opacity: e}}>
				<div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center'}}>
					<Kicker color={C.s}>ISE KEHTE HAIN</Kicker>
					<GlitchText t={t} at={L(58)} style={{fontFamily: MONT, fontWeight: 900, fontSize: 170, color: C.au, letterSpacing: 10, marginTop: 10, textShadow: '0 0 60px rgba(255,184,0,.45)'}}>RSA</GlitchText>
					<div style={{fontFamily: MONO, fontSize: 32, letterSpacing: 10, color: C.w}}>ALGORITHM</div>
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 720, display: 'flex', justifyContent: 'center', gap: 30}}>
					{['UPI', 'NET BANKING', 'AADHAAR', 'DEBIT CARD CHIP'].map((s, i) => <Chip key={s} color={C.g} style={{opacity: pop(t, w(59, s.split(' ')[0].toLowerCase()) - 0.1)}}>{s} ✓</Chip>)}
				</div>
			</AbsoluteFill>}
		</AbsoluteFill>
	);
};
