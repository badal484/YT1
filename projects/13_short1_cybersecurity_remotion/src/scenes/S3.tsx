import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, MONT, SG, MONO, SZ} from '../theme';
import {L, wt, sp, P, cl, eo, lerp, shot, rnd, count} from '../time';
import {Shot, Source, Kicker, Chip, VFX, Logo, Padlock, Hood, Cube, Bank, Sweep} from '../ui';

const Sphere: React.FC<{t: number; r: number; col: string; seed: number; mesh?: boolean}> = ({t, r, col, seed, mesh}) => {
	const vfx = React.useContext(VFX);
	const N = vfx ? 140 : 90;
	const pts = Array.from({length: N}).map((_, i) => {
		const y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y * y), th = i * 2.399 + t * (mesh ? -0.7 : 0.9) + seed;
		const x = Math.cos(th) * rad, z = Math.sin(th) * rad;
		const ty = y * Math.cos(0.4) - z * Math.sin(0.4), tz = y * Math.sin(0.4) + z * Math.cos(0.4);
		return {x: x * r, y: ty * r, z: tz};
	});
	return (
		<svg width={r * 2 + 40} height={r * 2 + 40} viewBox={`${-r - 20} ${-r - 20} ${r * 2 + 40} ${r * 2 + 40}`} style={{overflow: 'visible'}}>
			<defs><radialGradient id={`g${seed}`}><stop offset="0" stopColor={col} stopOpacity=".45" /><stop offset="1" stopColor={col} stopOpacity="0" /></radialGradient></defs>
			<circle r={r * 1.25} fill={`url(#g${seed})`} />
			{mesh && pts.map((a, i) => pts.slice(i + 1, i + 7).map((b, j) => {
				const d = Math.hypot(a.x - b.x, a.y - b.y);
				return d < r * 0.42 ? <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={col} strokeOpacity={0.12 + 0.3 * (a.z + 1) / 2} strokeWidth={1.5} /> : null;
			}))}
			{!mesh && [0, 60, 120].map((rot) => <ellipse key={rot} rx={r * 1.05} ry={r * 0.32} fill="none" stroke={col} strokeOpacity={0.55} strokeWidth={2} transform={`rotate(${rot + t * 30})`} />)}
			{pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={2 + 3 * (p.z + 1) / 2} fill={col} opacity={0.25 + 0.75 * (p.z + 1) / 2} />)}
			{!mesh && <g fill="#fff">{[0, 1, 2].map((k) => { const a = t * 2.2 + k * 2.1; return <circle key={k} cx={Math.cos(a) * r * 1.05 * Math.cos((k * 60 + t * 30) * Math.PI / 180) - Math.sin(a) * r * 0.32 * Math.sin((k * 60 + t * 30) * Math.PI / 180)} cy={Math.cos(a) * r * 1.05 * Math.sin((k * 60 + t * 30) * Math.PI / 180) + Math.sin(a) * r * 0.32 * Math.cos((k * 60 + t * 30) * Math.PI / 180)} r={7} style={{filter: `drop-shadow(0 0 8px ${col})`}} />; })}</g>}
		</svg>
	);
};

export const Quantum: React.FC<{t: number}> = ({t}) => {
	const S = shot('quantum');
	return (
		<Shot t={t} a={S.a} b={S.b}>
			{() => {
				const q = sp(t, wt(10, 'quantum') - 0.08), f = sp(t, wt(10, 'frontier') - 0.08);
				return (
					<AbsoluteFill>
						<div style={{position: 'absolute', left: SZ.l, top: 230, fontFamily: MONT, fontWeight: 900, fontSize: 84, color: C.w, opacity: cl(sp(t, S.a) * 2)}}>REASON?</div>
						<div style={{position: 'absolute', left: 30, top: 380, opacity: cl(q * 2), transform: `scale(${0.6 + 0.4 * q})`}}><Sphere t={t} r={190} col={C.c} seed={1} /></div>
						<div style={{position: 'absolute', left: 80, top: 860, fontFamily: MONT, fontWeight: 900, fontSize: 50, color: C.c, opacity: cl(q * 2), textShadow: `0 0 20px ${C.c}`}}>QUANTUM<br />COMPUTERS</div>
						<div style={{position: 'absolute', left: SZ.cx - 30, top: 620, fontFamily: MONT, fontWeight: 900, fontSize: 110, color: C.w, opacity: cl(f * 2)}}>+</div>
						<div style={{position: 'absolute', left: 470, top: 600, opacity: cl(f * 2), transform: `scale(${0.6 + 0.4 * f})`}}><Sphere t={t} r={190} col={C.o} seed={2} mesh /></div>
						<div style={{position: 'absolute', left: 540, top: 1080, fontFamily: MONT, fontWeight: 900, fontSize: 50, color: C.o, opacity: cl(f * 2), textShadow: `0 0 20px ${C.o}`}}>FRONTIER<br />AI</div>
					</AbsoluteFill>
				);
			}}
		</Shot>
	);
};

const SYS = [
	{n: 'upi', label: 'UPI', w: 'upi', lock: 'RSA'},
	{n: 'bank', label: 'NET BANKING', w: 'net', lock: 'RSA'},
	{n: 'whatsapp', label: 'WHATSAPP', w: 'whatsapp', lock: 'ECC'},
	{n: 'bitcoin', label: 'BITCOIN', w: 'bitcoin', lock: 'y²=x³+7'},
];
export const Locks: React.FC<{t: number}> = ({t}) => {
	const vfx = React.useContext(VFX);
	const S = shot('locks');
	const tod = wt(12, 'tod');
	const sh = P(t, tod, 1.1);
	return (
		<Shot t={t} a={S.a} b={S.b}>
			{() => (
				<AbsoluteFill>
					<Kicker text="TODAY'S DIGITAL LIFE RUNS ON MATH LOCKS" color={C.s} style={{position: 'absolute', left: SZ.l, top: 230, fontSize: 25, letterSpacing: 3}} />
					{/* binary ring */}
					{[300, 380].map((R, k) => (
						<div key={R} style={{position: 'absolute', left: SZ.cx - R, top: 760 - R, width: 2 * R, height: 2 * R, transform: `rotate(${(k ? -1 : 1) * t * 14}deg)`, opacity: 0.5 * cl(sp(t, S.a) * 2) * (1 - sh)}}>
							{Array.from({length: 48}).map((_, i) => <div key={i} style={{position: 'absolute', left: R, top: 0, height: R, transformOrigin: '0 100%', transform: `rotate(${i * 7.5}deg)`, fontFamily: MONO, fontSize: 22, color: k ? C.c : C.s}}>{rnd(i + k * 50) > 0.5 ? 1 : 0}</div>)}
						</div>
					))}
					{SYS.map((s, i) => {
						const at = wt(11, s.w) - 0.06, p = sp(t, at);
						if (t < at) return null;
						const col = i % 2 ? 1 : 0, row = i > 1 ? 1 : 0;
						const x = 120 + col * 400, y = 470 + row * 420;
						const lk = sp(t, wt(11, 'locks') - 0.05 + i * 0.06, {damping: 12, stiffness: 240});
						const dx = (rnd(i) - 0.5) * 900 * eo(sh), dy = (rnd(i + 4) * 0.8 + 0.2) * 1100 * sh * sh, rot = (rnd(i + 2) - 0.5) * 140 * sh;
						return (
							<div key={i} style={{position: 'absolute', left: x, top: y, width: 330, height: 360, opacity: cl(p * 2) * (1 - P(t, tod + 0.6, 0.5)), transform: `scale(${0.7 + 0.3 * p})`}}>
								<div style={{position: 'absolute', left: 65, top: 0, width: 200, height: 200, borderRadius: 40, background: '#121419', border: `2px solid ${t > tod ? C.r : 'rgba(234,234,234,.25)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: t > tod ? `translate(${dx * 0.3}px, ${dy * 0.3}px) rotate(${rot * 0.3}deg)` : undefined}}>
									{s.n === 'bank' ? <Bank size={110} /> : <Logo n={s.n} size={104} />}
								</div>
								<div style={{position: 'absolute', left: 0, width: 330, textAlign: 'center', top: 210, fontFamily: SG, fontWeight: 700, fontSize: 30, color: C.w, letterSpacing: 2}}>{s.label}</div>
								{/* padlock: halves split on shatter */}
								{lk > 0.01 && [0, 1].map((h) => (
									<div key={h} style={{position: 'absolute', left: 205, top: 110, clipPath: h ? 'polygon(50% 0,100% 0,100% 100%,40% 100%,60% 55%)' : 'polygon(0 0,50% 0,60% 55%,40% 100%,0 100%)',
										transform: `scale(${lk}) translate(${t > tod ? (h ? 1 : -1) * 90 * eo(sh) + dx * 0.15 : 0}px, ${t > tod ? dy * 0.4 : 0}px) rotate(${t > tod ? (h ? 1 : -1) * 40 * sh : 0}deg)`}}>
										<Padlock size={110} color={t > tod ? C.r : C.g} label={s.lock} lsize={s.lock.length > 3 ? 0.15 : 0.24} />
									</div>
								))}
							</div>
						);
					})}
					{/* shards */}
					{t > tod && Array.from({length: vfx ? 60 : 30}).map((_, i) => {
						const a = rnd(i) * Math.PI * 2, v = 300 + rnd(i + 1) * 900, x = SZ.cx + Math.cos(a) * v * eo(sh), y = 760 + Math.sin(a) * v * eo(sh) + 900 * sh * sh;
						return <div key={i} style={{position: 'absolute', left: x, top: y, width: 10 + rnd(i + 3) * 26, height: 6 + rnd(i + 5) * 16, background: i % 3 ? C.r : '#fff', opacity: 1 - sh, transform: `rotate(${rnd(i) * 360 + sh * 500}deg)`, clipPath: 'polygon(0 0,100% 30%,60% 100%)', boxShadow: `0 0 10px ${C.r}`}} />;
					})}
					{t > wt(12, 'quantum') - 0.05 && t < tod + 0.05 && <div style={{position: 'absolute', left: SZ.cx - 80, top: 680, opacity: cl(sp(t, wt(12, 'quantum')) * 2)}}><Sphere t={t} r={70} col={C.c} seed={3} /></div>}
					{t > wt(12, 'minutes') - 0.05 && <Chip text={t > tod ? 'BROKEN IN MINUTES' : 'MINUTES MEIN'} color={C.r} fill={t > tod} p={sp(t, wt(12, 'minutes') - 0.05)} size={50} style={{left: SZ.l + 60, top: 1110}} />}
					{t > tod && t < tod + 0.12 && <AbsoluteFill style={{background: '#fff', opacity: 0.5 * (1 - P(t, tod, 0.12))}} />}
				</AbsoluteFill>
			)}
		</Shot>
	);
};

export const Harvest: React.FC<{t: number}> = ({t}) => {
	const vfx = React.useContext(VFX);
	const S = shot('harvest');
	const jump = wt(14, '10');
	const unlock = wt(14, 'khol');
	return (
		<Shot t={t} a={S.a} b={S.b}>
			{() => {
				const yr = t < jump ? 2026 : Math.round(count(t, jump, 0.9, 2036, 2026));
				const fut = t > jump;
				const hk = sp(t, wt(13, 'hackers') - 0.05);
				return (
					<AbsoluteFill>
						<div style={{position: 'absolute', left: SZ.l, top: 226, opacity: cl(sp(t, wt(13, 'harvest') - 0.05) * 2)}}>
							<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 74, lineHeight: 1, color: C.o, textShadow: `0 0 26px ${C.o}88`}}>HARVEST NOW,</div>
							<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 74, lineHeight: 1.05, color: t > wt(13, 'decrypt') - 0.05 ? C.r : 'rgba(234,234,234,.25)'}}>DECRYPT LATER</div>
						</div>
						{/* year counter */}
						<div style={{position: 'absolute', right: 160, top: 450, textAlign: 'right'}}>
							<div style={{fontFamily: MONO, fontWeight: 800, fontSize: 92, color: fut ? C.c : C.w, textShadow: fut ? `0 0 30px ${C.c}` : 'none'}}>{yr}</div>
							{fut && <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: C.c, opacity: cl(sp(t, jump) * 2)}}>+10 SAAL BAAD</div>}
						</div>
						{/* hacker */}
						<div style={{position: 'absolute', left: SZ.l + 10, top: 440, opacity: cl(hk * 2), transform: `scale(${0.8 + 0.2 * hk})`}}><Hood size={220} glow={0.6 + 0.4 * Math.sin(t * 8)} /></div>
						{/* vacuum beam + flowing locked cubes into vault */}
						{!fut && <div style={{position: 'absolute', left: 260, top: 640, width: 520, height: 160, background: `linear-gradient(90deg, ${C.r}44, transparent)`, clipPath: 'polygon(0 40%,100% 0,100% 100%,0 60%)', opacity: cl(sp(t, wt(13, 'harvest')) * 2)}} />}
						{Array.from({length: 12}).map((_, i) => {
							const st = wt(13, 'harvest') + i * 0.22;
							if (t < st) return null;
							const q = cl((t - st) / 1.1);
							const x = lerp(860, 180, eo(q)), y = 650 + Math.sin(i * 1.7) * 60 * (1 - q) + (q >= 1 ? 0 : 0);
							const vx = 120 + (i % 4) * 82, vy = 960 + Math.floor(i / 4) * 82;
							const tx = q < 1 ? x : vx, ty = q < 1 ? y : vy;
							return <div key={i} style={{position: 'absolute', left: tx, top: ty, transform: `scale(${q < 1 ? lerp(1, 0.6, q) : 1})`}}><Cube s={76} col={t > unlock + i * 0.04 ? C.r : C.w} open={t > unlock + i * 0.04} /></div>;
						})}
						{/* vault box */}
						<div style={{position: 'absolute', left: 104, top: 944, width: 352, height: 270, border: `3px solid ${fut ? C.c : 'rgba(234,234,234,.35)'}`, borderRadius: 18}} />
						<div style={{position: 'absolute', left: 104, top: 1224, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.s, letterSpacing: 3}}>STOLEN · ENCRYPTED DATA</div>
						{/* quantum key */}
						{fut && <div style={{position: 'absolute', left: 560, top: 900, opacity: cl(sp(t, jump + 0.3) * 2), transform: `scale(${0.7 + 0.3 * sp(t, jump + 0.3)})`}}><Sphere t={t} r={110} col={C.c} seed={4} /></div>}
						{t > unlock - 0.05 && <Chip text="🔓 UNLOCKED" color={C.r} fill p={sp(t, unlock - 0.05, {damping: 10, stiffness: 260})} size={46} style={{left: 560, top: 1180}} />}
						{vfx && <Sweep t={t} at={jump} col="rgba(34,211,238,.3)" />}
						{fut && t < jump + 0.25 && <AbsoluteFill style={{background: C.c, opacity: 0.25 * (1 - P(t, jump, 0.25)), mixBlendMode: 'screen'}} />}
						<Source t={t} a={S.a} b={S.b} text="NSA · BREAKING DEFENSE · 2 DEC 2026" />
					</AbsoluteFill>
				);
			}}
		</Shot>
	);
};
