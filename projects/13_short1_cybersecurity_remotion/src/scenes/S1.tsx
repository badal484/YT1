import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, MONT, SG, MONO, SZ} from '../theme';
import {L, wt, sp, P, cl, eo, eio, lerp, shot, count, rnd} from '../time';
import {Logo, Shot, Source, Kicker, Chip, VFX, Shield, Sweep, impactK} from '../ui';

const ROWS = [
	{n: 'microsoft', name: 'Microsoft', v: -9, t: wt(0, 'microsoft'), tv: wt(0, '9%')},
	{n: 'google', name: 'Google', v: -10.5, t: wt(0, 'google'), tv: wt(0, '10.5%')},
	{n: 'meta', name: 'Meta', v: 6.6, t: wt(1, 'meta'), tv: wt(1, '6.6%')},
	{n: 'crowdstrike', name: 'CrowdStrike', v: 105, t: wt(2, 'crowdstrike'), tv: wt(2, '105%')},
	{n: 'fortinet', name: 'Fortinet', v: 126, t: wt(3, 'fortinet') - 0.1, tv: wt(3, '126%')},
	{n: 'paloalto', name: 'Palo Alto Networks', v: 153, t: wt(4, 'palo'), tv: wt(4, '153%')},
];
const fmt = (v: number, d: number) => (v >= 0 ? '+' : '-') + Math.abs(v).toFixed(d) + '%';

export const Bars: React.FC<{t: number}> = ({t}) => {
	const vfx = React.useContext(VFX);
	const S = shot('bars');
	const p2 = sp(t, L[2].s - 0.12, {damping: 18, stiffness: 120});
	const axis = lerp(445, 236, p2), k = lerp(23, 2.7, p2);
	const push = 1 + 0.035 * sp(t, wt(4, '153%') + 0.6, {damping: 9, stiffness: 120}) - 0.035 * P(t, 11.7, 0.35);
	const ik = impactK(t);
	const cam = vfx
		? `perspective(1600px) rotateX(${6 + Math.sin(t * 0.7) * 2}deg) rotateY(${-6 + Math.sin(t * 0.45) * 4 + p2 * 6}deg) scale(${push * lerp(0.98, 1.02, P(t, 0, 12))}) translate(${(rnd(Math.floor(t * 60)) - 0.5) * 18 * ik}px,${(rnd(Math.floor(t * 60) + 3) - 0.5) * 18 * ik}px)`
		: `scale(${push * lerp(1, 1.03, P(t, 0, 12))})`;
	return (
		<Shot t={t} a={S.a} b={S.b} fi={0.01} fo={0.12} zoomOut>
			{() => (
				<AbsoluteFill>
					<div style={{position: 'absolute', left: SZ.l, top: 236, width: SZ.r - SZ.l, transform: `translateY(${(1 - sp(t, 0.02)) * -40}px)`, opacity: cl(sp(t, 0.02) * 2)}}>
						<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 60, color: C.w, letterSpacing: -1.5, lineHeight: 1, whiteSpace: 'nowrap'}}>1-YEAR STOCK RETURNS</div>
						<div style={{height: 4, width: 220 * eo(P(t, 0.2, 0.6)), background: p2 > 0.5 ? C.g : C.r, marginTop: 16, boxShadow: `0 0 18px ${p2 > 0.5 ? C.g : C.r}`}} />
						<div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, color: C.s, marginTop: 14, letterSpacing: 2}}>{p2 < 0.5 ? 'BIG TECH (AI KINGS)' : 'BIG TECH  vs  CYBERSECURITY'}</div>
					</div>
					<AbsoluteFill style={{transform: cam, transformOrigin: '50% 55%'}}>
						{/* zero axis */}
						<div style={{position: 'absolute', left: axis - 2, top: 436, width: 4, height: 6 * 142 + 4, background: 'rgba(234,234,234,.5)', opacity: cl(sp(t, 0.3) * 2)}} />
						<div style={{position: 'absolute', left: axis - 40, top: 1300 - 0, width: 80, display: 'none', textAlign: 'center', fontFamily: MONO, fontSize: 22, color: C.s}}>0%</div>
						{ROWS.map((r, i) => {
							const y = 446 + i * 142;
							const a = sp(t, r.t - 0.05);
							if (t < r.t - 0.06) return null;
							const g = sp(t, r.tv, {damping: 15, stiffness: 150});
							const val = count(t, r.tv, r.v > 50 ? 0.85 : 0.4, r.v);
							const w = Math.abs(r.v) * k * g;
							const col = r.v < 0 ? C.r : C.g;
							const big = r.v > 50;
							const x0 = r.v < 0 ? axis - w : axis;
							const lx = r.v < 0 ? axis + 16 : axis + w + 16;
							return (
								<div key={i} style={{position: 'absolute', left: 0, top: y, width: 1080, height: 120, opacity: cl(a * 2), transform: `translateX(${(1 - a) * -60}px)`}}>
									<div style={{position: 'absolute', left: SZ.l, top: 14, width: 88, height: 88, borderRadius: 22, background: '#15171d', border: `2px solid ${big ? C.g + 'aa' : 'rgba(234,234,234,.25)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: big ? `0 0 26px ${C.g}55` : 'none'}}>
										<Logo n={r.n} size={52} color={r.n === 'microsoft' ? 'brand' : C.w} />
									</div>
									<div style={{position: 'absolute', left: 170, top: -2, fontFamily: SG, fontWeight: 700, fontSize: 28, color: big ? C.w : C.s, whiteSpace: 'nowrap', letterSpacing: 1}}>{r.name}</div>
									{/* bar */}
									<div style={{position: 'absolute', left: x0, top: 42, width: Math.max(2, w), height: 58, borderRadius: 8, background: `linear-gradient(${r.v < 0 ? 270 : 90}deg, ${col}66, ${col})`, boxShadow: `0 0 ${big ? 40 : 18}px ${col}${big ? 'aa' : '66'}`}}>
										{vfx && <div style={{position: 'absolute', left: 0, right: 0, top: -14, height: 14, background: `${col}bb`, transform: 'skewX(-45deg)', transformOrigin: '0 100%'}} />}
										{vfx && big && <div style={{position: 'absolute', right: -6, top: -18, width: 30, height: 94, borderRadius: 20, background: `radial-gradient(circle, #fff, ${col}00 70%)`, opacity: 0.8 * (1 - P(t, r.tv + 0.9, 0.4))}} />}
									</div>
									{vfx && big && g > 0.05 && g < 1.02 && <div style={{position: 'absolute', left: axis, top: 50, width: w, height: 42, background: `linear-gradient(90deg, transparent, rgba(255,255,255,${0.35 * (1 - P(t, r.tv + 0.5, 0.5))}))`, filter: 'blur(6px)'}} />}
									<div style={{position: 'absolute', left: lx, top: 34, fontFamily: MONT, fontWeight: 900, fontSize: big ? 64 : 48, color: col, opacity: cl(g * 3), textShadow: `0 0 ${big ? 26 : 10}px ${col}88`, transform: `scale(${big ? 1 + 0.08 * (1 - P(t, r.tv + 0.85, 0.3)) * P(t, r.tv + 0.7, 0.15) : 1})`, transformOrigin: '0 50%'}}>
										{fmt(val, Math.abs(r.v) < 20 ? 1 : 0)}
									</div>
								</div>
							);
						})}
					</AbsoluteFill>
					{vfx && <Sweep t={t} at={wt(4, '153%') + 0.85} col="rgba(22,199,132,.25)" />}
					<Source t={t} a={0} b={S.b} text="YAHOO FINANCE · 1-YEAR PRICE RETURN" />
				</AbsoluteFill>
			)}
		</Shot>
	);
};

const GlitchText: React.FC<{t: number; at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({t, at, children, style}) => {
	const g = 1 - P(t, at, 0.28);
	const p = sp(t, at, {damping: 12, stiffness: 220});
	const j = g > 0 ? (rnd(Math.floor(t * 60)) - 0.5) * 30 * g : 0;
	return (
		<div style={{...style, transform: `translateX(${j}px) scale(${0.85 + 0.15 * p})`, opacity: cl(p * 3), filter: g > 0 ? `drop-shadow(${-8 * g}px 0 0 ${C.r}) drop-shadow(${8 * g}px 0 0 ${C.c})` : undefined}}>{children}</div>
	);
};

export const Hook: React.FC<{t: number}> = ({t}) => {
	const vfx = React.useContext(VFX);
	const S = shot('hook');
	const a = S.a;
	return (
		<Shot t={t} a={S.a} b={S.b} fi={0.01} fo={0.14} zoomOut>
			{() => {
				const strike = eo(P(t, a + 0.25, 0.3));
				const flow = P(t, wt(5, 'smart'), 1.6);
				return (
					<AbsoluteFill>
						<AbsoluteFill style={{background: `radial-gradient(ellipse 60% 40% at 46% 62%, ${C.g}22, transparent 70%)`}} />
						{t >= wt(5, 'smart') - 0.05 && <Chip text="SMART MONEY" color={C.o} p={sp(t, wt(5, 'smart') - 0.05)} style={{left: SZ.cx - 170, top: 300}} />}
						<GlitchText t={t} at={a + 0.02} style={{position: 'absolute', left: SZ.l, width: SZ.r - SZ.l, top: 430, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 116, lineHeight: 1, color: C.w}}>
							<span style={{color: C.c, position: 'relative', display: 'inline-block', textShadow: `0 0 30px ${C.c}88`}}>AI
								<span style={{position: 'absolute', left: -10, top: '50%', height: 12, width: `${strike * 120}%`, background: C.r, transform: 'rotate(-8deg)', boxShadow: `0 0 16px ${C.r}`}} /></span> CHHOD KAR
						</GlitchText>
						<div style={{position: 'absolute', left: SZ.cx - 40, top: 590, fontFamily: MONT, fontWeight: 900, fontSize: 110, color: C.w, opacity: cl(sp(t, a + 0.3) * 2), transform: `translateY(${Math.sin(t * 6) * 8}px)`}}>↓</div>
						<GlitchText t={t} at={a + 0.36} style={{position: 'absolute', left: SZ.l - 20, width: SZ.r - SZ.l + 40, top: 760, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 92, letterSpacing: -2, lineHeight: 1}}>
							<span style={{background: `linear-gradient(180deg, #8dffd0, ${C.g})`, WebkitBackgroundClip: 'text', color: 'transparent', filter: `drop-shadow(0 0 ${vfx ? 30 : 18}px ${C.g}aa)`}}>CYBERSECURITY?</span>
						</GlitchText>
						<div style={{position: 'absolute', left: SZ.cx - 75, top: 930, opacity: cl(sp(t, a + 0.6) * 2), transform: `scale(${0.6 + 0.4 * sp(t, a + 0.6)})`}}><Shield size={150} color={C.g} fill="rgba(22,199,132,.12)" /></div>
						{/* money flow: dots from AI to shield */}
						{flow > 0 && Array.from({length: 14}).map((_, i) => {
							const q = (flow * 2.2 + i / 14) % 1;
							return <div key={i} style={{position: 'absolute', left: lerp(300, SZ.cx, q) + Math.sin(q * 9 + i) * 30, top: lerp(500, 1000, q), fontFamily: MONT, fontWeight: 900, fontSize: 36, color: C.o, opacity: (1 - q) * cl(flow * 4), textShadow: `0 0 14px ${C.o}`}}>₹</div>;
						})}
						{t >= wt(5, 'kyun') - 0.05 && <Chip text="KYUN?" color={C.o} fill p={sp(t, wt(5, 'kyun') - 0.05, {damping: 10, stiffness: 260})} size={56} style={{left: SZ.cx - 110, top: 1130, transform: `rotate(-4deg) scale(${sp(t, wt(5, 'kyun') - 0.05, {damping: 10, stiffness: 260})})`}} />}
					</AbsoluteFill>
				);
			}}
		</Shot>
	);
};
