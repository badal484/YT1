import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Item, W, LN, P, cl, eo, lerp, rnd} from './time';
import {C, MONT, MONO, SG, Grain, Vignette, GlitchText, Kicker, Source, Glass, pop} from './ui';
import {Logo} from './Logo';
import IN from './data/india.json';
const Icon: React.FC<{n: string}> = ({n}) => {
	if (n === 'aadhaar') return <svg width={54} height={54} viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#EAECEF" strokeWidth="1.6" /><path d="M7 15c1.5-5 8.5-5 10 0M9 12.2c1-2.2 5-2.2 6 0M12 6v2" stroke="#EAECEF" strokeWidth="1.4" fill="none" strokeLinecap="round" /></svg>;
	if (n === 'bank') return <svg width={54} height={54} viewBox="0 0 24 24"><path d="M3 9 12 4l9 5H3zM5 10v7M9 10v7M15 10v7M19 10v7M3 19h18" stroke="#EAECEF" strokeWidth="1.6" fill="none" strokeLinejoin="round" /></svg>;
	return <Logo name={n} size={54} />;
};
const ICONS = [['whatsapp', 'WhatsApp'], ['upi', 'UPI'], ['aadhaar', 'Aadhaar'], ['bank', 'Bank'], ['bitcoin', 'Bitcoin']];
export const S04: React.FC<{it: Item; t: number; f: number}> = ({it, t, f}) => {
	const lt = t - it.s; const l1 = LN('seg_04', 1), l2 = LN('seg_04', 2), l3 = LN('seg_04', 3);
	const mapK = eo(P(t, it.s, 1.2)); const S = 1.05;
	const tilt = lerp(42, 30, eo(P(t, it.s, 3)));
	const zoom = lerp(1, 1.12, eo(P(t, l2.s, 3)));
	const cards = pop(t, W('seg_04', 'cert') - 0.3, 0.5) * (1 - P(t, l2.s - 0.3, 0.4));
	const city = [[300, 520], [390, 380], [520, 470], [340, 640], [430, 700], [560, 300]];
	const tAlert = W('seg_04', 'alert');
	const red = P(t, tAlert - 0.3, 0.8);
	const fo = 1 - P(t, it.e - 0.25, 0.25);
	return (
		<AbsoluteFill style={{background: C.bg, overflow: 'hidden', opacity: 1}}>
			<AbsoluteFill style={{background: `radial-gradient(ellipse 50% 60% at 50% 55%, rgba(255,42,60,${0.06 + red * 0.1}), transparent 70%)`}} />
			<div style={{position: 'absolute', left: 960 - (IN.w * S) / 2, top: 140, width: IN.w * S, height: IN.h * S, transform: `perspective(1800px) rotateX(${tilt}deg) rotateZ(${Math.sin(lt * 0.25) * 3}deg) scale(${zoom})`, opacity: mapK * fo}}>
				<svg width={IN.w * S} height={IN.h * S} viewBox={`0 0 ${IN.w} ${IN.h}`} style={{position: 'absolute', overflow: 'visible'}}>
					<defs><pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.6" fill="rgba(234,236,239,.45)" /></pattern></defs>
					<path d={IN.d} fill="url(#dots)" stroke={red > 0.5 ? C.r : C.cy} strokeWidth={2.5} strokeDasharray="4000" strokeDashoffset={4000 * (1 - eo(P(t, it.s, 2)))} style={{filter: `drop-shadow(0 0 12px ${red > 0.5 ? C.r : C.cy})`}} />
					{city.map(([x, y], i) => {
						const at = tAlert - 0.3 + i * 0.22; if (t < at) return null;
						return <g key={i}>{[0, 1, 2].map((j) => {const k = ((t - at + j * 0.6) % 1.8) / 1.8; return <circle key={j} cx={x} cy={y} r={8 + k * 90} fill="none" stroke={C.r} strokeWidth={3 * (1 - k)} opacity={1 - k} />;})}<circle cx={x} cy={y} r={7} fill={C.r} /></g>;
					})}
				</svg>
			</div>
			{/* CERT-In cutout */}
			{cards > 0 && <div style={{position: 'absolute', left: 90, top: 300, width: 620, opacity: cards, transform: `translateX(${(1 - cards) * -60}px) rotate(-2deg)`}}>
				<Glass accent="rgba(255,42,60,.6)" style={{padding: '34px 40px'}}>
					<div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 4, color: C.r}}>● ALERT • 7 DEC 2026</div>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 54, color: C.w, marginTop: 12, lineHeight: 1.1}}>CERT-In Alerts<br />Indian Banks</div>
					<div style={{fontFamily: SG, fontSize: 26, color: C.s, marginTop: 16}}>Banks • Companies • Government offices</div>
				</Glass>
			</div>}
			{cards > 0 && <div style={{position: 'absolute', right: 110, top: 380, textAlign: 'right', opacity: cards}}><Kicker color={C.s}>INDIAN COMPUTER EMERGENCY</Kicker><Kicker color={C.s}>RESPONSE TEAM</Kicker></div>}
			{/* not foreign news */}
			{t > l1.s - 0.2 && t < l2.s && <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: pop(t, l1.s - 0.2) * (1 - P(t, l2.s - 0.3, 0.3))}}><GlitchText t={t} at={l1.s - 0.2} style={{fontFamily: MONT, fontWeight: 900, fontSize: 76, color: C.w}}>YE <span style={{color: C.r}}>FOREIGN NEWS</span> NAHI HAI</GlitchText></div>}
			{/* orbiting icons */}
			{t > l2.s - 0.4 && ICONS.map(([n, label], i) => {
				const at = W('seg_04', label.toLowerCase().slice(0, 4), 0, 2) - 0.15; const k = back(P(t, at, 0.45));
				const a = (i / ICONS.length) * Math.PI * 2 + (t - l2.s) * 0.35 - Math.PI / 2; const R = 400, ry = 0.42;
				const x = 960 + Math.cos(a) * R, y = 560 + Math.sin(a) * R * ry; const d = (Math.sin(a) + 1) / 2;
				const danger = P(t, W('seg_04', 'khatra') - 0.2, 0.4);
				return <div key={n} style={{position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: 30, background: 'rgba(14,16,22,.85)', border: `2px solid ${danger > 0.5 ? C.r : 'rgba(255,255,255,.2)'}`, boxShadow: danger > 0.5 ? `0 0 ${30 + 20 * Math.sin(t * 9 + i)}px rgba(255,42,60,.6)` : '0 20px 40px rgba(0,0,0,.6)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, transform: `scale(${Math.max(0, k) * (0.78 + 0.3 * d)})`, zIndex: Math.round(d * 10), opacity: fo * Math.min(1, Math.max(0, k))}}><Icon n={n} /><div style={{fontFamily: SG, fontWeight: 600, fontSize: 20, color: C.w}}>{label}</div></div>;
			})}
			{t > W('seg_04', 'khatra') - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, bottom: 90, textAlign: 'center', opacity: pop(t, W('seg_04', 'khatra') - 0.2) * (1 - P(t, l3.s - 0.2, 0.3))}}><span style={{fontFamily: MONT, fontWeight: 900, fontSize: 64, color: C.r, letterSpacing: 4, textShadow: '0 0 40px rgba(255,42,60,.6)'}}>⚠ SAB PAR KHATRA</span></div>}
			{t > l3.s - 0.1 && <div style={{position: 'absolute', left: 0, right: 0, bottom: 90, textAlign: 'center', opacity: pop(t, l3.s - 0.1) * fo}}><span style={{fontFamily: MONT, fontWeight: 900, fontSize: 64, color: C.w, letterSpacing: 2}}>INDIA MEIN <span style={{color: C.au}}>ABHI KYA HUA?</span></span></div>}
			<Vignette k={0.6} />
			<Grain f={f} />
		</AbsoluteFill>
	);
};
const back = (x: number) => {const c = 1.70158; return x <= 0 ? 0 : 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);};
