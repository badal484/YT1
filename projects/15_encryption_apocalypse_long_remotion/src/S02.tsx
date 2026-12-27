import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Item, W, LN, P, cl, eo, eio, lerp, rnd} from './time';
import {C, MONT, MONO, SG, Grain, Vignette, GlitchText, Kicker, Source, pop} from './ui';
import {Logo} from './Logo';
const ROWS = [
	{n: 'Meta', logo: 'meta', v: 6.62, key: 'meta'}, {n: 'Microsoft', logo: 'microsoft', v: -9.18, key: 'microsoft'},
	{n: 'Amazon', logo: 'amazon', v: 12.39, key: 'amazon'}, {n: 'Google', logo: 'google', v: -10.57, key: 'google'},
	{n: 'Palo Alto Networks', logo: 'paloalto', v: 152.98, key: 'palo'}, {n: 'Fortinet', logo: 'fortinet', v: 126.02, key: 'fortinet'}, {n: 'CrowdStrike', logo: 'crowdstrike', v: 105.73, key: 'crowdstrike'},
];
const K = 5.1, AX = 540, RH = 100;
export const S02: React.FC<{it: Item; t: number; f: number}> = ({it, t, f}) => {
	const lt = t - it.s;
	const tShock = W('seg_02', 'shockwave'), tNum = W('seg_02', 'zara'), l2 = LN('seg_02', 2), l4 = LN('seg_02', 4), l5 = LN('seg_02', 5), l6 = LN('seg_02', 6), l8 = LN('seg_02', 8);
	const nameT = [W('seg_02', 'meta', 0, 2), W('seg_02', 'microsoft', 0, 2), W('seg_02', 'amazon', 0, 2), W('seg_02', 'google', 0, 2), W('seg_02', 'palo', 0, 6), W('seg_02', 'fortinet', 0, 6), W('seg_02', 'crowdstrike', 0, 6)];
	const valT = [W('seg_02', 'meta', 0, 4), W('seg_02', 'microsoft', 0, 4), W('seg_02', 'amazon', 0, 4), W('seg_02', 'google', 0, 4), W('seg_02', '153', 0, 8) - 0.4, W('seg_02', '153', 0, 8) - 0.6, W('seg_02', '106', 0, 8) - 0.3];
	// intro: shockwave
	const intro = 1 - P(t, tNum - 0.5, 0.5);
	const chartIn = eo(P(t, tNum - 0.3, 0.7));
	const glide = eio(P(t, l5.s, 1.6));
	const surge = eo(P(t, valT[6], 1.2));
	const shockK = P(t, tShock, 1.4);
	return (
		<AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
			<AbsoluteFill style={{background: `radial-gradient(ellipse 60% 55% at 60% ${lerp(40, 62, glide)}%, rgba(22,199,132,${0.05 + surge * 0.18}), transparent 70%)`}} />
			{/* ---- intro: US market shockwave */}
			{intro > 0 && <AbsoluteFill style={{opacity: intro}}>
				<div style={{position: 'absolute', inset: 0, perspective: 1400}}>
					<div style={{position: 'absolute', left: -200, right: -200, top: 620, height: 900, transform: 'rotateX(68deg)', backgroundImage: 'linear-gradient(rgba(0,240,255,.25) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(0,240,255,.25) 1.5px, transparent 1.5px)', backgroundSize: '80px 80px', backgroundPosition: `0 ${lt * 60}px`}} />
				</div>
				{[0, 0.25, 0.5].map((d, i) => {const k = P(t, tShock + d, 1.3); return k > 0 && k < 1 ? <div key={i} style={{position: 'absolute', left: 960 - 1300 * k, top: 640 - 380 * k, width: 2600 * k, height: 760 * k, borderRadius: '50%', border: `${6 * (1 - k)}px solid ${C.r}`, boxShadow: `0 0 60px ${C.r}`, opacity: 1 - k}} /> : null;})}
				<div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', transform: shockK > 0 && shockK < 0.4 ? `translate(${(rnd(f) - .5) * 24}px,${(rnd(f + 1) - .5) * 14}px)` : undefined}}>
					<Kicker style={{opacity: pop(t, it.s + 0.2)}}>NYSE • NASDAQ • WALL STREET</Kicker>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 104, color: C.w, marginTop: 18, opacity: pop(t, it.s + 0.3)}}>AMERICA KA STOCK MARKET</div>
					{t > tShock - 0.1 && <GlitchText t={t} at={tShock - 0.1} d={0.5} style={{fontFamily: MONT, fontWeight: 900, fontSize: 150, color: C.r, letterSpacing: 8, marginTop: 6, textShadow: '0 0 60px rgba(255,42,60,.6)'}}>SHOCKWAVE</GlitchText>}
				</div>
				{/* ticker tape */}
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 120, height: 64, background: 'rgba(255,255,255,.04)', borderTop: '1px solid rgba(255,255,255,.12)', borderBottom: '1px solid rgba(255,255,255,.12)', overflow: 'hidden'}}>
					<div style={{whiteSpace: 'nowrap', fontFamily: MONO, fontSize: 28, lineHeight: '64px', transform: `translateX(${-lt * 180}px)`}}>
						{Array.from({length: 4}).map((_, r) => ['META', 'MSFT', 'AMZN', 'GOOGL', 'PANW', 'FTNT', 'CRWD', 'NDX'].map((s, i) => <span key={r + s} style={{marginRight: 60, color: i >= 4 && i < 7 ? C.g : C.r}}>{s} {i >= 4 && i < 7 ? '▲' : '▼'} {(rnd(i + r) * 4 + 0.5).toFixed(2)}%</span>))}
					</div>
				</div>
			</AbsoluteFill>}
			{/* ---- 3D tilted bar race */}
			{chartIn > 0 && <div style={{position: 'absolute', inset: 0, perspective: 2000, opacity: chartIn}}>
				<div style={{position: 'absolute', left: 0, right: 0, top: 66, textAlign: 'center'}}>
					<Kicker color={C.s} style={{letterSpacing: 5}}>1-YEAR RETURNS</Kicker>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 52, color: C.w, marginTop: 8}}>BIG TECH <span style={{color: C.s}}>VS</span> <span style={{color: C.g}}>CYBERSECURITY</span></div>
				</div>
				<div style={{position: 'absolute', left: 110, top: 215, width: 1700, height: ROWS.length * RH + 40, transformStyle: 'preserve-3d', transform: `rotateX(${lerp(20, 8, glide)}deg) rotateY(${lerp(-16, -5, glide)}deg) translateZ(${(1 - chartIn) * -400 + glide * 60}px) translateY(${lerp(150, -10, glide)}px)`}}>
					<div style={{position: 'absolute', left: AX, top: -10, bottom: 0, width: 2, background: 'rgba(234,236,239,.4)'}} />
					{[0, 50, 100, 150].map((g) => <div key={g} style={{position: 'absolute', left: AX + g * K, top: -10, bottom: 0, width: 1, background: 'rgba(255,255,255,.06)'}}><div style={{position: 'absolute', top: -30, left: -20, fontFamily: MONO, fontSize: 16, color: C.s}}>{g ? `+${g}%` : '0'}</div></div>)}
					{ROWS.map((r, i) => {
						const big = i < 4; const nk = pop(t, nameT[i] - 0.15, 0.4); if (nk <= 0) return null;
						const vk = big ? eo(P(t, valT[i], 0.7)) : eo(P(t, valT[i], 1.3));
						const v = r.v * vk; const w = Math.abs(v) * K; const col = r.v > 0 ? C.g : C.r;
						const dim = big && t > l5.s ? 1 - 0.45 * glide : 1;
						return (
							<div key={i} style={{position: 'absolute', left: 0, top: i * RH + (i >= 4 ? 34 : 0), height: RH - 16, width: 1700, opacity: nk * dim, transform: `translateX(${(1 - nk) * -60}px)`}}>
								<div style={{position: 'absolute', left: 0, width: AX - 110, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 18}}>
									<span style={{fontFamily: big ? SG : MONT, fontWeight: big ? 600 : 800, fontSize: big ? 36 : 40, color: C.w, whiteSpace: 'nowrap'}}>{r.n}</span>
									<Logo name={r.logo} size={44} />
								</div>
								<div style={{position: 'absolute', left: r.v < 0 ? AX - w : AX + 2, width: w, top: 8, bottom: 8, borderRadius: 6, background: r.v > 0 ? `linear-gradient(90deg, rgba(22,199,132,.55), ${C.g})` : `linear-gradient(270deg, rgba(255,42,60,.55), ${C.r})`, boxShadow: big ? 'none' : `0 0 ${30 + surge * 40}px rgba(22,199,132,${0.35 + surge * 0.3})`}} />
								{vk > 0 && <div style={{position: 'absolute', left: r.v < 0 ? AX + 18 : AX + w + 18, width: 300, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: MONO, fontWeight: 800, fontSize: big ? 34 : 50, color: col, textShadow: big ? 'none' : '0 0 24px rgba(22,199,132,.6)'}}>{v > 0 ? '+' : ''}{v.toFixed(2)}%</div>}
							</div>
						);
					})}
				</div>
				<Source text="Yahoo Finance • 1-year price return" o={chartIn} />
			</div>}
			<Vignette k={0.6} />
			<Grain f={f} />
		</AbsoluteFill>
	);
};
