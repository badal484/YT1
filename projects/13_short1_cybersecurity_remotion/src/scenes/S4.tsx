import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, MONT, SG, MONO, SZ} from '../theme';
import {L, wt, sp, P, cl, eo, lerp, shot, rnd} from '../time';
import {Shot, Chip, VFX, Logo, Padlock, Bank, Shield, Sweep, Kicker} from '../ui';

const ICONS = ['bank', 'upi', 'whatsapp', 'bitcoin', 'google', 'microsoft', 'meta', 'bank', 'upi', 'bank', 'whatsapp', 'bitcoin', 'bank', 'meta', 'upi', 'google'];
export const Domino: React.FC<{t: number}> = ({t}) => {
	const vfx = React.useContext(VFX);
	const S = shot('domino');
	const flip0 = wt(15, 'badalna') - 0.05;
	const money = wt(16, 'paisa');
	return (
		<Shot t={t} a={S.a} b={S.b} fo={0.05}>
			{() => {
				const ph2 = P(t, L[16].s - 0.1, 0.5);
				const gridY = lerp(0, -20, eo(ph2)), gridS = lerp(1, 0.6, eo(ph2));
				return (
					<AbsoluteFill>
						<div style={{position: 'absolute', left: SZ.l, top: 226, opacity: cl(sp(t, S.a) * 2)}}>
							<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 64, lineHeight: 1.05, color: C.w}}>HAR BANK.<br />HAR COMPANY.</div>
							<div style={{display: 'flex', gap: 20, marginTop: 14, fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3}}>
								<span style={{color: C.r, textDecoration: t > flip0 + 0.5 ? 'line-through' : 'none'}}>OLD LOCKS</span><span style={{color: C.s}}>→</span><span style={{color: C.g, opacity: cl((t - flip0) * 3)}}>NEW LOCKS</span>
							</div>
						</div>
						<div style={{position: 'absolute', left: SZ.l + 20, top: 480, width: 830, transform: `translateY(${gridY}px) scale(${gridS})`, transformOrigin: '50% 0', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26}}>
							{ICONS.map((n, i) => {
								const r = Math.floor(i / 4), c = i % 4;
								const at = S.a + 0.08 + (r + c) * 0.07, p = sp(t, at);
								const ft = flip0 + (r + c) * 0.11, f = cl((t - ft) / 0.28);
								const col = f > 0.5 ? C.g : C.r;
								return (
									<div key={i} style={{height: 180, borderRadius: 26, background: '#111318', border: `2px solid ${col}88`, boxShadow: `0 0 ${f > 0.5 ? 24 : 10}px ${col}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
										opacity: cl(p * 2), transform: `perspective(800px) rotateY(${Math.sin(f * Math.PI) * 90 * (vfx ? 1 : 0.9)}deg) translateY(${(1 - p) * 40}px) rotate(${vfx && f > 0 && f < 1 ? 8 * Math.sin(f * Math.PI) : 0}deg)`}}>
										{n === 'bank' ? <Bank size={78} color={C.w} /> : <Logo n={n} size={70} color={n === 'microsoft' ? C.w : C.w} />}
										<div style={{position: 'absolute', right: 10, bottom: 8}}>{f > 0.5 ? <Shield size={44} color={C.g} fill="rgba(22,199,132,.2)" /> : <Padlock size={34} color={C.r} open={0.6} />}</div>
									</div>
								);
							})}
						</div>
						{/* profit curve */}
						{ph2 > 0 && (() => {
							const g = eo(P(t, L[16].s + 0.1, 3.2));
							const pts = Array.from({length: 41}).map((_, i) => { const x = i / 40; return [SZ.l + 30 + x * 800, 1230 - (x * x * 250 + Math.sin(x * 14) * 12 * x)]; });
							const n = Math.max(2, Math.floor(g * 41));
							const d = pts.slice(0, n).map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
							const tip = pts[n - 1];
							return (
								<svg style={{position: 'absolute', left: 0, top: 0, opacity: cl(ph2 * 2)}} width={1080} height={1920}>
									<defs><linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.g} stopOpacity=".35" /><stop offset="1" stopColor={C.g} stopOpacity="0" /></linearGradient></defs>
									<path d={`${d} L${tip[0]},1230 L${SZ.l + 30},1230 Z`} fill="url(#pf)" />
									<path d={d} stroke={C.g} strokeWidth={8} fill="none" strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.g})`}} />
									<circle cx={tip[0]} cy={tip[1]} r={14} fill="#fff" style={{filter: `drop-shadow(0 0 14px ${C.g})`}} />
									<text x={SZ.l + 30} y={1270} fill={C.s} fontFamily={MONO} fontSize={24} letterSpacing={3}>CYBERSECURITY REVENUE ↗ (ILLUSTRATIVE)</text>
								</svg>
							);
						})()}
						{t > money - 0.05 && <Chip text="₹ SABSE BADA PAISA" color={C.g} fill p={sp(t, money - 0.05, {damping: 11, stiffness: 240})} size={50} style={{left: SZ.l + 10, top: 1010}} />}
						{vfx && t > money && Array.from({length: 26}).map((_, i) => {
							const q = P(t, money + rnd(i) * 0.8, 1.6);
							return q > 0 && q < 1 ? <div key={i} style={{position: 'absolute', left: SZ.l + rnd(i + 2) * 800, top: 1250 - q * 900, fontFamily: MONT, fontWeight: 900, fontSize: 40 + rnd(i) * 30, color: C.g, opacity: 1 - q, textShadow: `0 0 14px ${C.g}`}}>₹</div> : null;
						})}
						{vfx && <Sweep t={t} at={flip0 + 0.7} col="rgba(22,199,132,.22)" />}
					</AbsoluteFill>
				);
			}}
		</Shot>
	);
};

export const Punch: React.FC<{t: number}> = ({t}) => {
	const vfx = React.useContext(VFX);
	const S = shot('punch');
	if (t < S.a - 0.01) return null;
	const l1 = sp(t, wt(17, 'ai') - 0.05), l2 = sp(t, wt(18, 'us') - 0.05), l3 = sp(t, wt(18, 'usse') - 0.04, {damping: 10, stiffness: 200});
	const hit = P(t, wt(18, 'usse'), 0.6);
	const shake = vfx && hit > 0 && hit < 1 ? (1 - hit) * 14 : 0;
	return (
		<AbsoluteFill style={{transform: `translate(${(rnd(Math.floor(t * 60)) - 0.5) * shake}px, ${(rnd(Math.floor(t * 60) + 1) - 0.5) * shake}px) scale(${lerp(1, 1.05, P(t, S.a, S.b - S.a))})`}}>
			<AbsoluteFill style={{background: `radial-gradient(ellipse 70% 45% at 50% 50%, ${t > wt(18, 'usse') ? C.g + '30' : C.c + '18'}, transparent 70%)`}} />
			<div style={{position: 'absolute', left: SZ.l, width: SZ.r - SZ.l, top: 470, textAlign: 'center'}}>
				<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 80, lineHeight: 1.05, color: C.w, opacity: cl(l1 * 2), transform: `translateY(${(1 - l1) * 40}px)`}}>
					<span style={{color: C.c, textShadow: `0 0 26px ${C.c}`}}>AI</span> JITNA<br />POWERFUL HOGA,
				</div>
				<div style={{fontFamily: MONT, fontWeight: 800, fontSize: 50, lineHeight: 1.18, color: C.w, marginTop: 44, opacity: cl(l2 * 2), transform: `translateY(${(1 - l2) * 40}px)`}}>
					US AI SE BACHANE WALE<br /><span style={{color: C.g}}>LOCKS KA BUSINESS</span>
				</div>
				<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 104, lineHeight: 1, marginTop: 44, opacity: cl(l3 * 3), transform: `scale(${lerp(1.6, 1, cl(l3))})`, color: C.g, textShadow: `0 0 ${vfx ? 50 : 30}px ${C.g}`, letterSpacing: -2}}>
					USSE BHI<br />BADA HOGA.
				</div>
			</div>
			{t > wt(18, 'usse') && <div style={{position: 'absolute', left: SZ.cx - 90, top: 1200, opacity: cl(sp(t, wt(18, 'usse') + 0.3) * 2)}}><Shield size={180} color={C.g} fill="rgba(22,199,132,.15)" /></div>}
			{vfx && hit > 0 && hit < 1 && <div style={{position: 'absolute', left: SZ.cx - 600 * hit, top: 800 - 600 * hit, width: 1200 * hit, height: 1200 * hit, borderRadius: '50%', border: `${10 * (1 - hit)}px solid ${C.g}`, opacity: 1 - hit}} />}
		</AbsoluteFill>
	);
};
