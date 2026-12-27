import React from 'react';
import {AbsoluteFill} from 'remotion';
import {LN, WL, P, cl, eo, eio, lerp, rnd} from './time';
import {C, MONT, MONO, SG, GlitchText, Kicker, Glass, pop} from './ui';
import {Lock, Key, Phone, QR, Hacker, Head, Chip, vis} from './kit';
import {Logo} from './Logo';
const S = 'seg_05'; const L = (i: number) => LN(S, i).s; const E = (i: number) => LN(S, i).e; const w = (i: number, x: string, n = 0) => WL(S, i, x, n);
/* A: lines 0-7 hook */
export const A: React.FC<{t: number}> = ({t}) => {
	const q = [[5, 'DUNIYA KI SARKAREIN', 'ITNI GHABRAYI KYUN?', C.r], [7, 'HUM INDIANS KE LIYE', 'BILLION-DOLLAR MAUKA?', C.g]] as const;
	return (
		<AbsoluteFill>
			<Head t={t} at={L(0)} out={L(4)} top={300} size={64} text={<>ENTREPRENEUR • TECH • <span style={{color: C.g}}>INVESTOR</span></>} />
			{t < L(4) && t > w(3, '8') - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, top: 430, textAlign: 'center', opacity: pop(t, w(3, '8') - 0.2) * (1 - P(t, L(4) - 0.3, 0.3))}}>
				<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 210, color: C.au, lineHeight: 1, textShadow: '0 0 60px rgba(255,184,0,.4)'}}>8<span style={{fontSize: 90, color: C.w}}> MINUTE</span></div>
				<div style={{fontFamily: MONO, fontSize: 28, letterSpacing: 8, color: C.s, marginTop: 14}}>AANKHEIN KHOL DENGE</div>
			</div>}
			{t > L(4) - 0.2 && t < L(5) + 0.2 && <AbsoluteFill style={{opacity: vis(t, L(4), L(5))}}>
				<div style={{position: 'absolute', left: 560, top: 230, width: 800, height: 600, perspective: 1400}}>
					<div style={{transform: `rotateY(-16deg) rotateX(8deg)`, width: 520, margin: '0 auto'}}>
						<Glass style={{padding: 40, height: 420}}>
							<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 4, color: C.s}}>GOVERNMENT DOCUMENT</div>
							{[1, .8, .95, .7, .9, .6].map((x, i) => <div key={i} style={{height: 14, width: `${x * 100}%`, background: i === 2 || i === 3 ? 'rgba(0,240,255,.5)' : 'rgba(255,255,255,.12)', borderRadius: 4, marginTop: 28}} />)}
						</Glass>
					</div>
					<svg width={800} height={600} style={{position: 'absolute', left: 0, top: -120}}><path d={`M120 560 Q 380 ${560 - 420 * eo(P(t, L(4) + 1, 2))} 760 ${560 - 520 * eo(P(t, L(4) + 1, 2))}`} fill="none" stroke={C.g} strokeWidth={10} strokeLinecap="round" style={{filter: `drop-shadow(0 0 18px ${C.g})`}} /></svg>
				</div>
				<Head t={t} at={L(4)} top={880} size={52} text={<>KUCH LINES → <span style={{color: C.g}}>STOCKS AASMAAN PAR</span></>} />
			</AbsoluteFill>}
			{q.map(([li, a, b, col], i) => {
				const st = L(li as number) - 0.1; const en = i === 0 ? L(6) : L(8);
				if (t < st - 0.3 || t > en + 0.3) return null;
				return <AbsoluteFill key={i} style={{opacity: vis(t, st, en), alignItems: 'center', justifyContent: 'center'}}>
					<div style={{textAlign: 'center'}}>
						<div style={{fontFamily: MONO, fontSize: 30, letterSpacing: 8, color: C.s}}>{a}</div>
						<GlitchText t={t} at={st} style={{fontFamily: MONT, fontWeight: 900, fontSize: 104, color: col as string, marginTop: 14, textShadow: `0 0 50px ${col}66`}}>{b}</GlitchText>
					</div>
				</AbsoluteFill>;
			})}
			{t > L(6) - 0.2 && t < L(7) && <Head t={t} at={L(6)} out={L(7)} top={440} size={110} color={C.au} text="SABSE ZAROORI —" />}
		</AbsoluteFill>
	);
};
/* B: lines 8-15 chai + UPI path */
const NODES = [['📱', 'PHONE'], ['📡', 'ROUTER / TOWER'], ['〰', 'CABLES'], ['🖥', 'UPI SERVER'], ['🏦', 'BANK']];
const Node: React.FC<{i: number; k: number; hot: boolean}> = ({i, k, hot}) => {
	const icons = [
		<svg key="p" width="70" height="70" viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2.2" fill="none" stroke="#EAECEF" strokeWidth="1.5" /><circle cx="12" cy="18.5" r=".9" fill="#EAECEF" /></svg>,
		<svg key="r" width="70" height="70" viewBox="0 0 24 24"><path d="M12 10v12M8 22h8M6 6a8 8 0 0 1 12 0M8.5 8.5a4.5 4.5 0 0 1 7 0" fill="none" stroke="#EAECEF" strokeWidth="1.5" strokeLinecap="round" /><circle cx="12" cy="10" r="1.4" fill="#EAECEF" /></svg>,
		<svg key="c" width="70" height="70" viewBox="0 0 24 24"><path d="M2 8c5 0 5 8 10 8s5-8 10-8M2 12c5 0 5 6 10 6s5-6 10-6" fill="none" stroke="#EAECEF" strokeWidth="1.5" /></svg>,
		<svg key="s" width="70" height="70" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="5" rx="1" fill="none" stroke="#EAECEF" strokeWidth="1.5" /><rect x="4" y="10" width="16" height="5" rx="1" fill="none" stroke="#EAECEF" strokeWidth="1.5" /><rect x="4" y="17" width="16" height="4" rx="1" fill="none" stroke="#EAECEF" strokeWidth="1.5" /><circle cx="7" cy="5.5" r=".8" fill={C.g} /><circle cx="7" cy="12.5" r=".8" fill={C.g} /></svg>,
		<svg key="b" width="70" height="70" viewBox="0 0 24 24"><path d="M3 9 12 4l9 5H3zM5 10v7M9 10v7M15 10v7M19 10v7M3 19h18" stroke="#EAECEF" strokeWidth="1.5" fill="none" strokeLinejoin="round" /></svg>,
	];
	return <div style={{width: 210, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 30}px) scale(${0.9 + 0.1 * k})`}}>
		<div style={{width: 130, height: 130, margin: '0 auto', borderRadius: 30, border: `2px solid ${hot ? C.cy : 'rgba(255,255,255,.2)'}`, background: 'rgba(12,14,19,.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: hot ? `0 0 40px ${C.cy}55` : 'none'}}>{icons[i]}</div>
		<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, letterSpacing: 2, color: C.w, marginTop: 16}}>{NODES[i][1]}</div>
	</div>;
};
export const B: React.FC<{t: number; f: number}> = ({t, f}) => {
	const chai = vis(t, L(8), L(12)); const path = vis(t, L(12), L(16) + 0.2);
	const scan = P(t, w(11, 'scan') - 0.2, 0.8);
	const nt = [L(12) + 0.4, w(13, 'wi'), w(13, 'tower'), w(14, 'cables'), w(15, 'bank')];
	const xs = [130, 470, 810, 1150, 1490];
	return (
		<AbsoluteFill>
			{chai > 0 && <AbsoluteFill style={{opacity: chai}}>
				<Head t={t} at={L(8)} out={L(10)} top={90} size={58} text={<>BILKUL <span style={{color: C.cy}}>SIMPLE</span> — NO CODING</>} />
				{/* chai cup */}
				<div style={{position: 'absolute', left: 360, top: 330, opacity: pop(t, L(10) - 0.3)}}>
					<svg width="380" height="420" viewBox="0 0 190 210">
						{[0, 1, 2].map((i) => <path key={i} d={`M${70 + i * 22} 70 q-12 -18 0 -34 q12 -16 0 -32`} fill="none" stroke="rgba(234,236,239,.35)" strokeWidth="4" strokeLinecap="round" strokeDasharray="90" strokeDashoffset={(t * 50 + i * 30) % 180 - 90} />)}
						<path d="M40 80h110l-12 110a12 12 0 0 1-12 10H64a12 12 0 0 1-12-10z" fill="rgba(255,255,255,.06)" stroke="#EAECEF" strokeWidth="4" />
						<path d="M45 100h100l-9 88a8 8 0 0 1-8 7H62a8 8 0 0 1-8-7z" fill="#B5651D" opacity=".85" />
						<path d="M150 100h12a16 16 0 0 1 0 40h-16" fill="none" stroke="#EAECEF" strokeWidth="4" />
					</svg>
					<div style={{textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 90, color: C.au, marginTop: -20}}>₹20</div>
				</div>
				{/* phone + QR */}
				<div style={{position: 'absolute', left: 1080, top: 170, transform: `rotate(${lerp(8, -4, eo(P(t, L(11) - 0.5, 1)))}deg)`, opacity: pop(t, L(11) - 0.5)}}>
					<Phone w={330}>
						<div style={{position: 'absolute', left: 35, top: 120, width: 260, height: 260, background: '#EAECEF', borderRadius: 16, padding: 18}}><QR size={224} color="#07080B" /></div>
						<div style={{position: 'absolute', left: 35, top: 120 + 260 * scan, width: 260, height: 4, background: C.cy, boxShadow: `0 0 20px ${C.cy}`, opacity: scan > 0 && scan < 1 ? 1 : 0}} />
						<div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', fontFamily: SG, fontWeight: 700, fontSize: 30, color: C.w}}>Pay <span style={{color: C.g}}>₹20</span></div>
						<div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: MONO, fontSize: 18, color: C.s}}>Sharma Chai Stall</div>
						{scan >= 1 && <div style={{position: 'absolute', left: 115, top: 540, width: 100, height: 100, borderRadius: 50, background: C.g, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${eo(P(t, w(11, 'scan') + 0.7, 0.3))})`}}><svg width="56" height="56" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" /></svg></div>}
					</Phone>
					<div style={{position: 'absolute', left: -80, top: 590}}><Logo name="upi" size={90} /></div>
				</div>
			</AbsoluteFill>}
			{path > 0 && <AbsoluteFill style={{opacity: path}}>
				<Head t={t} at={L(12)} top={110} size={52} text={<>1 SECOND • <span style={{color: C.cy}}>KHULA INTERNET</span></>} sub="YOUR PAYMENT DETAILS TRAVEL THROUGH" />
				<div style={{position: 'absolute', left: 0, right: 0, top: 420, height: 6}}>
					<div style={{position: 'absolute', left: xs[0] + 105, width: (xs[4] - xs[0]) * eo(P(t, nt[0], nt[4] - nt[0] + 0.3)), top: 62, height: 4, background: `linear-gradient(90deg, ${C.cy}, rgba(0,240,255,.3))`, boxShadow: `0 0 18px ${C.cy}`}} />
				</div>
				{xs.map((x, i) => <div key={i} style={{position: 'absolute', left: x, top: 420}}><Node i={i} k={pop(t, nt[i] - 0.2)} hot={t > nt[i]} /></div>)}
				{/* packets */}
				{Array.from({length: 7}).map((_, i) => {const ph = ((t - nt[0]) * 0.35 + i / 7) % 1; if (t < nt[1]) return null; return <div key={i} style={{position: 'absolute', left: xs[0] + 105 + (xs[4] - xs[0]) * ph - 30, top: 462, padding: '4px 10px', borderRadius: 6, background: 'rgba(0,240,255,.18)', border: `1px solid ${C.cy}`, fontFamily: MONO, fontSize: 15, color: C.cy}}>₹20</div>;})}
				<div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', opacity: pop(t, w(15, 'chaiwale'))}}><Chip color={C.au}>→ seedha chaiwale ke bank tak</Chip></div>
			</AbsoluteFill>}
		</AbsoluteFill>
	);
};
/* C: lines 16-19 hacker in the middle bounces off padlock */
export const Cc: React.FC<{t: number; f: number}> = ({t, f}) => {
	const lockAt = w(18, 'secret') - 0.2; const lk = P(t, lockAt, 0.35); const bounce = P(t, lockAt + 0.4, 0.6);
	const shake = t > lockAt + 0.35 && t < lockAt + 0.8 ? (rnd(f) - 0.5) * 14 : 0;
	const hx = lerp(960, 960, 0) + (bounce > 0 ? -Math.sin(bounce * Math.PI) * 80 : 0);
	return (
		<AbsoluteFill>
			<Head t={t} at={L(16)} out={L(18)} top={90} size={54} text={<>ITNI SAARI WIRES • <span style={{color: C.r}}>KOI BHI BEECH MEIN?</span></>} />
			<Head t={t} at={L(18)} top={90} size={54} text={<>PHIR WO <span style={{color: C.g}}>UDA KYUN NAHI PAATA?</span></>} out={L(19) + 0.3} />
			<Head t={t} at={L(19) + 0.2} top={90} size={54} text={<>SIRF <span style={{color: C.au}}>AAPKA BANK</span> HI KHOL SAKTA HAI</>} />
			<div style={{position: 'absolute', left: 140, right: 140, top: 560, height: 4, background: 'rgba(0,240,255,.4)', boxShadow: `0 0 16px ${C.cy}`}} />
			<div style={{position: 'absolute', left: 90, top: 470}}><Phone w={90} /></div>
			<div style={{position: 'absolute', right: 80, top: 490, fontSize: 120}}><svg width="140" height="140" viewBox="0 0 24 24"><path d="M3 9 12 4l9 5H3zM5 10v7M9 10v7M15 10v7M19 10v7M3 19h18" stroke="#EAECEF" strokeWidth="1.4" fill="none" /></svg></div>
			{/* message envelope travelling */}
			{(() => {const x = lerp(280, 1580, ((t - L(16)) * 0.12) % 1); return <div style={{position: 'absolute', left: x - 80, top: 508, width: 160, height: 104, borderRadius: 12, background: 'rgba(14,16,22,.95)', border: `2px solid ${lk > 0 ? C.g : C.cy}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: lk > 0 ? `0 0 30px ${C.g}66` : 'none'}}>
				{lk > 0 ? <div style={{transform: `scale(${lerp(1.8, 1, eo(lk))})`}}><Lock size={54} color={C.g} glow /></div> : <span style={{fontFamily: MONO, fontSize: 22, color: C.cy}}>₹20 • PIN</span>}
			</div>;})()}
			{/* hacker */}
			<div style={{position: 'absolute', left: hx - 100 + shake, top: 220 - (bounce > 0 ? Math.sin(bounce * Math.PI) * 40 : 0), opacity: pop(t, w(17, 'hacker') - 0.2), transform: `rotate(${bounce > 0 ? -Math.sin(bounce * Math.PI) * 12 : 0}deg)`}}>
				<Hacker size={200} />
				{t < lockAt && <div style={{position: 'absolute', left: 92, top: 196, width: 16, height: 110, background: `linear-gradient(${C.r}, transparent)`, opacity: 0.8}} />}
			</div>
			{t > lockAt + 0.3 && t < lockAt + 1.3 && <div style={{position: 'absolute', left: 860, top: 650, fontFamily: MONT, fontWeight: 900, fontSize: 80, color: C.g, opacity: 1 - P(t, lockAt + 0.8, 0.5), transform: `scale(${1 + P(t, lockAt + 0.3, 1) * 0.4})`}}>CLICK</div>}
			{t > lockAt + 0.5 && <div style={{position: 'absolute', left: 1130, top: 270, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.r, opacity: pop(t, lockAt + 0.5)}}>ACCESS DENIED ✕</div>}
		</AbsoluteFill>
	);
};
/* D: lines 20-27 open padlocks + box */
export const D: React.FC<{t: number; f: number}> = ({t, f}) => {
	const locks = Array.from({length: 40}, (_, i) => ({x: 120 + (i % 10) * 186 + (Math.floor(i / 10) % 2) * 60, y: 230 + Math.floor(i / 10) * 150, d: rnd(i + 3) * 1.2}));
	const ph1 = vis(t, L(20), L(23)); const ph2 = vis(t, L(23), L(26)); const ph3 = vis(t, L(26), L(28));
	const keyAt = w(22, 'chaabi') - 0.2; const click = w(24, 'click') - 0.1;
	const boxX = lerp(-300, 760, eo(P(t, L(23), 1.2)));
	const thief = P(t, L(25), 1.2);
	return (
		<AbsoluteFill>
			{ph1 > 0 && <AbsoluteFill style={{opacity: ph1}}>
				<Head t={t} at={L(20)} top={70} size={52} text={<>KARODON <span style={{color: C.cy}}>KHULE TAALE</span> — POORI DUNIYA MEIN</>} />
				{locks.map((l, i) => <div key={i} style={{position: 'absolute', left: l.x, top: l.y, opacity: pop(t, L(20) + 1 + l.d, 0.4), transform: `scale(${0.8 + 0.2 * pop(t, L(20) + 1 + l.d, 0.4)})`}}><Lock size={62} open={1} color={i % 7 === 3 ? C.cy : 'rgba(234,236,239,.75)'} /></div>)}
				{t > keyAt && <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', opacity: pop(t, keyAt)}}><div style={{display: 'inline-flex', alignItems: 'center', gap: 30, padding: '20px 40px', borderRadius: 20, background: 'rgba(10,12,16,.92)', border: `2px solid ${C.au}`}}><Key size={130} /><span style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: C.w}}>CHAABI SIRF <span style={{color: C.au}}>BANK</span> KE PAAS</span></div></div>}
			</AbsoluteFill>}
			{ph2 > 0 && <AbsoluteFill style={{opacity: ph2}}>
				<Head t={t} at={L(23)} top={90} size={54} text={<>₹20 → BOX → <span style={{color: C.g}}>BANK KA TAALA</span></>} />
				<div style={{position: 'absolute', left: boxX, top: 360, width: 400, height: 320}}>
					<svg width="400" height="320" viewBox="0 0 400 320"><path d="M40 110 200 50l160 60v150l-160 60-160-60z" fill="rgba(22,24,30,.95)" stroke="#EAECEF" strokeWidth="4" /><path d="M40 110l160 60 160-60M200 170v150" stroke="#EAECEF" strokeWidth="4" fill="none" /></svg>
					<div style={{position: 'absolute', left: 60, top: 150, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: C.au, transform: 'skewY(20deg)'}}>₹20</div>
					<div style={{position: 'absolute', left: 230, top: 140 - (1 - eo(P(t, click - 0.5, 0.5))) * 120, transform: `scale(${t > click ? 1 + 0.15 * (1 - P(t, click, 0.3)) : 1})`}}><Lock size={110} open={t > click ? 0 : 1} color={t > click ? C.g : C.w} glow={t > click} /></div>
				</div>
				{t > click && t < click + 1.2 && <div style={{position: 'absolute', left: 1180, top: 400, fontFamily: MONT, fontWeight: 900, fontSize: 110, color: C.g, opacity: 1 - P(t, click + 0.6, 0.6), textShadow: `0 0 40px ${C.g}`}}>CLICK!</div>}
				<div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', opacity: pop(t, w(24, 'bhej', 0) + 0.2)}}><Chip color={C.g}>LOCKED • SENT ✓</Chip></div>
			</AbsoluteFill>}
			{ph2 > 0 && thief > 0 && <div style={{position: 'absolute', left: lerp(1700, 1250, eo(thief)), top: 340, opacity: ph2}}><Hacker size={240} />{t > w(25, 'khol') && <div style={{position: 'absolute', left: -60, top: 260, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.r, whiteSpace: 'nowrap'}}>KHOL NAHI PAYEGA ✕</div>}</div>}
			{ph3 > 0 && <AbsoluteFill style={{opacity: ph3, alignItems: 'center', justifyContent: 'center'}}>
				<div style={{position: 'relative', width: 1400, height: 500}}>
					{Array.from({length: 9}).map((_, i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 60 + i * 50, height: 3, background: `linear-gradient(90deg, transparent, ${C.cy}${i % 2 ? '55' : 'aa'}, transparent)`, transform: `translateX(${Math.sin(t * 2 + i) * 30}px)`}} />)}
					<div style={{position: 'absolute', left: 560, top: 110, opacity: 0.35 + 0.3 * Math.sin(t * 6)}}><Lock size={260} open={0} color="rgba(234,236,239,.5)" /></div>
					<div style={{position: 'absolute', left: 580, top: 140, fontFamily: MONT, fontWeight: 900, fontSize: 300, color: C.r, opacity: pop(t, L(26) + 1)}}>✕</div>
				</div>
				<Head t={t} at={w(27, 'phir') - 0.2} top={850} size={70} text={<>PHIR YE HOTA <span style={{color: C.au}}>KAISE</span> HAI?</>} />
				<Head t={t} at={L(26)} top={90} size={52} text={<>WIRES MEIN <span style={{color: C.s}}>LOHE KA TAALA</span> NAHI HOTA</>} />
			</AbsoluteFill>}
		</AbsoluteFill>
	);
};
