import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import logos from './data/logos.json';
import {C, MONT, SG, MONO, SZ} from './theme';
import {W, L, CUES, cl, P, eo, sp, norm, rnd, lerp} from './time';

export const VFX = React.createContext(false);

// ---------- brand logos (simple-icons + fallbacks) ----------
export const Logo: React.FC<{n: string; size: number; color?: string; style?: React.CSSProperties}> = ({n, size, color = C.w, style}) => {
	const lg = (logos as any)[n];
	if (n === 'microsoft') {
		const g = size * 0.47;
		return (
			<div style={{width: size, height: size, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: size * 0.06, ...style}}>
				{['#F25022', '#7FBA00', '#00A4EF', '#FFB900'].map((c, i) => <div key={i} style={{background: color === 'brand' ? c : color, width: g, height: g}} />)}
			</div>
		);
	}
	return (
		<svg viewBox={lg.vb} width={size} height={size} style={style}>
			{lg.paths.map(([d, o]: [string, number], i: number) => <path key={i} d={d} fill={color === 'brand' ? C.w : color} opacity={o} />)}
		</svg>
	);
};

// ---------- line-art icons ----------
export const Bank: React.FC<{size: number; color?: string}> = ({size, color = C.w}) => (
	<svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={1.6} strokeLinejoin="round">
		<path d="M3 9.5 12 4l9 5.5H3z" /><path d="M5 10v8M9.6 10v8M14.4 10v8M19 10v8M3 20.5h18" />
	</svg>
);
export const Shield: React.FC<{size: number; color?: string; fill?: string}> = ({size, color = C.g, fill = 'none'}) => (
	<svg viewBox="0 0 24 24" width={size} height={size} fill={fill} stroke={color} strokeWidth={1.7} strokeLinejoin="round">
		<path d="M12 2.8 20 6v5.6c0 4.9-3.3 8.4-8 9.6-4.7-1.2-8-4.7-8-9.6V6l8-3.2z" /><path d="m8.4 12 2.5 2.5 4.8-5" strokeLinecap="round" />
	</svg>
);
export const Padlock: React.FC<{size: number; color?: string; open?: number; label?: string; lsize?: number}> = ({size, color = C.w, open = 0, label, lsize = 0.2}) => (
	<svg viewBox="0 0 100 120" width={size} height={size * 1.2} fill="none" stroke={color} strokeWidth={6}>
		<path d={`M28 ${52 - open * 18} V36 a22 22 0 0 1 44 0 V52`} strokeLinecap="round" transform={`translate(${open * 22} ${-open * 10})`} />
		<rect x="14" y="52" width="72" height="58" rx="10" fill="rgba(10,10,12,.85)" />
		{label ? <text x="50" y="90" fill={color} stroke="none" textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={100 * lsize}>{label}</text> : <circle cx="50" cy="80" r="7" fill={color} stroke="none" />}
	</svg>
);
export const Hood: React.FC<{size: number; color?: string; glow?: number}> = ({size, color = C.r, glow = 1}) => (
	<svg viewBox="0 0 100 110" width={size} height={size * 1.1}>
		<defs><radialGradient id="hv" cx="50%" cy="45%" r="50%"><stop offset="0" stopColor="#000" /><stop offset="1" stopColor="#120507" /></radialGradient></defs>
		<path d="M50 4C26 4 14 26 14 50c0 14 4 24 10 32L6 106h88L76 82c6-8 10-18 10-32C86 26 74 4 50 4z" fill="#15080a" stroke={color} strokeWidth={3} />
		<path d="M50 24c-14 0-22 12-22 27 0 15 9 26 22 26s22-11 22-26c0-15-8-27-22-27z" fill="url(#hv)" />
		<circle cx="41" cy="52" r="3.2" fill={color} opacity={glow} /><circle cx="59" cy="52" r="3.2" fill={color} opacity={glow} />
	</svg>
);
export const Cube: React.FC<{s: number; col?: string; lock?: boolean; open?: boolean}> = ({s, col = C.w, lock = true, open = false}) => (
	<svg viewBox="0 0 60 60" width={s} height={s}>
		<path d="M30 4 54 17 30 30 6 17z" fill="rgba(234,234,234,.16)" stroke={col} strokeWidth={1.6} />
		<path d="M6 17v26l24 13V30z" fill="rgba(234,234,234,.06)" stroke={col} strokeWidth={1.6} />
		<path d="M54 17v26L30 56V30z" fill="rgba(234,234,234,.1)" stroke={col} strokeWidth={1.6} />
		{lock && <g transform="translate(36 34) scale(.13)"><Padlock size={100} color={open ? C.r : col} open={open ? 1 : 0} /></g>}
	</svg>
);
export const XLogo: React.FC<{size: number}> = ({size}) => (
	<svg viewBox="0 0 24 24" width={size} height={size}><path fill="#fff" d="M18.9 1.2h3.7l-8 9.1 9.4 12.5h-7.4l-5.8-7.6-6.6 7.6H.5L9 13 0 1.2h7.6l5.2 6.9 6.1-6.9zm-1.3 19.4h2L6.5 3.2H4.3z" /></svg>
);

// ---------- background ----------
export const Background: React.FC<{t: number; tint?: string; grid?: number}> = ({t, tint = 'transparent', grid = 1}) => {
	const vfx = React.useContext(VFX);
	return (
		<AbsoluteFill style={{background: C.bg}}>
			<AbsoluteFill style={{opacity: 0.55 * grid, backgroundImage: 'linear-gradient(rgba(234,234,234,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(234,234,234,.055) 1px,transparent 1px)', backgroundSize: '60px 60px', backgroundPosition: `0 ${vfx ? (t * 24) % 60 : 0}px`}} />
			<AbsoluteFill style={{background: `radial-gradient(ellipse 80% 55% at 50% 40%, ${tint}, transparent 70%)`}} />
		</AbsoluteFill>
	);
};
export const Grain: React.FC<{t: number; amt?: number}> = ({t, amt = 0.03}) => {
	const f = Math.floor(t * 30);
	return <AbsoluteFill style={{backgroundImage: `url(${staticFile('fx/noise.png')})`, backgroundPosition: `${(rnd(f) * 512) | 0}px ${(rnd(f + 9) * 512) | 0}px`, opacity: amt * 3.2, mixBlendMode: 'overlay', pointerEvents: 'none'}} />;
};
export const Vignette: React.FC<{k?: number}> = ({k = 1}) => <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 65% at 50% 45%, transparent 45%, rgba(0,0,0,${0.75 * k}) 100%)`, pointerEvents: 'none'}} />;

// ---------- shot wrapper: fades + (VFX) glitch-in ----------
export const Shot: React.FC<{t: number; a: number; b: number; fi?: number; fo?: number; children: (lt: number) => React.ReactNode; zoomOut?: boolean}> = ({t, a, b, fi = 0.18, fo = 0.18, children, zoomOut}) => {
	const vfx = React.useContext(VFX);
	if (t < a - 0.01 || t > b + fo) return null;
	const o = Math.min(cl((t - a) / fi + (fi === 0 ? 1 : 0)), cl((b + fo - t) / fo));
	const gi = vfx ? 1 - P(t, a, 0.22) : 0;
	const sc = vfx ? lerp(1.08, 1, eo(P(t, a, 0.45))) * (zoomOut ? lerp(1, 1.12, eo(P(t, b - 0.05, fo + 0.05))) : 1) : lerp(1.025, 1, eo(P(t, a, 0.5)));
	const inner = children(t - a);
	if (!vfx || gi <= 0.01) return <AbsoluteFill style={{opacity: o, transform: `scale(${sc})`}}>{inner}</AbsoluteFill>;
	const off = 22 * gi * (rnd(Math.floor(t * 60)) - 0.3);
	return (
		<AbsoluteFill style={{opacity: o, transform: `scale(${sc})`}}>
			<AbsoluteFill style={{transform: `translateX(${off}px)`, filter: `drop-shadow(${-10 * gi}px 0 0 rgba(234,57,67,.85)) drop-shadow(${10 * gi}px 0 0 rgba(34,211,238,.85))`}}>{inner}</AbsoluteFill>
			{[0, 1, 2, 3].map((k) => {
				const y = rnd(k * 7 + Math.floor(t * 40)) * 1700;
				return <AbsoluteFill key={k} style={{clipPath: `inset(${y}px 0 ${1920 - y - 60 - rnd(k) * 90}px 0)`, transform: `translateX(${(rnd(k + Math.floor(t * 50)) - 0.5) * 160 * gi}px)`}}>{inner}</AbsoluteFill>;
			})}
		</AbsoluteFill>
	);
};

// ---------- kinetic captions (2-3 words, y≈1340) ----------
const HOT: [RegExp, string][] = [[/^(9%|10\.5%)$/, C.r], [/^6\.6%$/, C.g], [/^(105%|126%|153%|24%)$/, C.g], [/^(nsa|certin|hackers|tod|nahi)$/, C.r], [/^(quantum|ai|frontier)$/, C.c], [/^(harvest|now|decrypt|later)$/, C.o], [/^(cybersecurity|locks|business|bada)$/, C.g], [/^(24|15|10|2026|nasdaq|upi|bitcoin|whatsapp)$/, C.c]];
const DISP: Record<string, string> = {'0:9%': '-9%', '0:10.5%': '-10.5%', '1:6.6%': '+6.6%', '2:105%': '+105%', '3:126%': '+126%', '4:153%': '+153%', '7:24%': '+24%'};
type G = {s: number; e: number; ws: {w: string; s: number; k: string}[]};
const GROUPS: G[] = (() => {
	const out: G[] = [];
	for (const ln of L) {
		const ws = W.filter((w) => w.line === ln.i);
		let cur: any[] = [];
		const push = () => { if (cur.length) out.push({s: cur[0].s, e: 0, ws: cur}); cur = []; };
		ws.forEach((w, j) => {
			const raw = w.w.replace(/["“”—]/g, '');
			const k = norm(raw);
			cur.push({w: DISP[`${ln.i}:${k}`] || raw.replace(/[,.!?:;]+$/, ''), s: w.s, k});
			const len = cur.map((x) => x.w).join(' ').length;
			if (cur.length >= 3 || /[,.!?:]$/.test(raw) || len > 15 || j === ws.length - 1) push();
		});
	}
	out.forEach((g, i) => { const nx = out[i + 1]; const lastE = W.find((w) => w.s === g.ws[g.ws.length - 1].s)!.e; g.e = nx && nx.s - lastE < 0.5 ? nx.s : lastE + 0.25; });
	return out;
})();
export const Captions: React.FC<{t: number; hide?: (t: number) => boolean}> = ({t, hide}) => {
	const vfx = React.useContext(VFX);
	if (hide && hide(t)) return null;
	const g = GROUPS.find((x) => t >= x.s - 0.03 && t < x.e);
	if (!g) return null;
	const pin = sp(t, g.s - 0.03, {damping: 13, stiffness: 260});
	return (
		<div style={{position: 'absolute', left: SZ.l, width: SZ.r - SZ.l, top: 1290, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0 18px', transform: `translateY(${(1 - pin) * 26}px) scale(${0.92 + 0.08 * pin})`, opacity: cl(pin * 1.6)}}>
			{g.ws.map((w, i) => {
				const on = t >= w.s - 0.02;
				const col = HOT.find(([re]) => re.test(w.k))?.[1];
				const pop = col && on ? 1 + 0.08 * Math.max(0, 1 - Math.abs(sp(t, w.s, {damping: 10, stiffness: 300}) - 1) * 0 - P(t, w.s + 0.18, 0.2)) : 1;
				return (
					<span key={i} style={{fontFamily: MONT, fontWeight: 900, fontSize: 76, lineHeight: 1.05, letterSpacing: -1, textTransform: 'uppercase', color: on ? (col || '#fff') : 'rgba(255,255,255,.55)', transform: `scale(${pop})`, display: 'inline-block',
						textShadow: `0 6px 0 rgba(0,0,0,.65), 0 0 2px #000${col && on ? `, 0 0 ${vfx ? 34 : 22}px ${col}99` : ''}`, WebkitTextStroke: '2px rgba(0,0,0,.55)'}}>{w.w}</span>
				);
			})}
		</div>
	);
};

// ---------- small bits ----------
export const Source: React.FC<{t: number; a: number; b: number; text: string}> = ({t, a, b, text}) => {
	const o = Math.min(P(t, a + 0.2, 0.3), 1 - P(t, b - 0.2, 0.2));
	if (o <= 0) return null;
	return <div style={{position: 'absolute', left: SZ.l, top: 1452, fontFamily: SG, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: 'rgba(234,234,234,.55)', opacity: o}}>SOURCE • {text}</div>;
};
export const Kicker: React.FC<{text: string; color?: string; style?: React.CSSProperties}> = ({text, color = C.w, style}) => (
	<div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 6, color, ...style}}>{text}</div>
);
export const Chip: React.FC<{text: string; color: string; p: number; style?: React.CSSProperties; fill?: boolean; size?: number}> = ({text, color, p, style, fill, size = 34}) => (
	<div style={{position: 'absolute', padding: '12px 24px', border: `3px solid ${color}`, borderRadius: 14, fontFamily: MONT, fontWeight: 900, fontSize: size, letterSpacing: 1, color: fill ? C.bg : color, background: fill ? color : 'rgba(10,10,12,.82)', boxShadow: `0 0 30px ${color}55`, transform: `scale(${p})`, opacity: cl(p * 2), whiteSpace: 'nowrap', ...style}}>{text}</div>
);

// ---------- VFX: particles, light sweep, scanlines, flashes, shake ----------
export const Particles: React.FC<{t: number; n?: number; col?: string; speed?: number}> = ({t, n = 70, col = C.c, speed = 1}) => (
	<AbsoluteFill style={{pointerEvents: 'none'}}>
		{Array.from({length: n}).map((_, i) => {
			const x = rnd(i) * 1080, sp_ = (0.3 + rnd(i + 3)) * 60 * speed, y = (rnd(i + 5) * 2100 - t * sp_) % 2100;
			const yy = y < 0 ? y + 2100 : y; const s = 2 + rnd(i + 8) * 5; const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * (1 + rnd(i) * 3) + i));
			return i % 5 === 0
				? <div key={i} style={{position: 'absolute', left: x, top: yy - 100, fontFamily: MONO, fontSize: 18 + s * 3, color: col, opacity: 0.25 * tw}}>{rnd(i + Math.floor(t * 3)) > 0.5 ? '1' : '0'}</div>
				: <div key={i} style={{position: 'absolute', left: x, top: yy - 100, width: s, height: s, borderRadius: '50%', background: col, opacity: 0.35 * tw, boxShadow: `0 0 ${s * 3}px ${col}`}} />;
		})}
	</AbsoluteFill>
);
export const Scanlines: React.FC<{t: number}> = ({t}) => (
	<AbsoluteFill style={{pointerEvents: 'none', backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0 2px, transparent 2px 5px)', opacity: 0.9}}>
		<div style={{position: 'absolute', left: 0, right: 0, height: 260, top: ((t * 520) % 2400) - 300, background: 'linear-gradient(180deg,transparent,rgba(34,211,238,.06),transparent)'}} />
	</AbsoluteFill>
);
export const impactK = (t: number) => {
	let k = 0;
	for (const x of CUES.impacts) { const d = t - x; if (d >= 0 && d < 0.5) k = Math.max(k, Math.exp(-d * 9)); }
	return k;
};
export const Flash: React.FC<{t: number; col?: string}> = ({t, col = '#fff'}) => {
	const k = impactK(t);
	return k > 0.02 ? <AbsoluteFill style={{background: col, opacity: k * 0.28, mixBlendMode: 'screen', pointerEvents: 'none'}} /> : null;
};
export const Sweep: React.FC<{t: number; at: number; col?: string}> = ({t, at, col = 'rgba(255,255,255,.22)'}) => {
	const p = P(t, at, 0.7);
	if (p <= 0 || p >= 1) return null;
	return <AbsoluteFill style={{pointerEvents: 'none', background: `linear-gradient(115deg, transparent ${lerp(-30, 110, p)}%, ${col} ${lerp(-22, 118, p)}%, transparent ${lerp(-14, 126, p)}%)`, mixBlendMode: 'screen'}} />;
};
export const Guides: React.FC = () => (
	<AbsoluteFill style={{pointerEvents: 'none'}}>
		<div style={{position: 'absolute', left: SZ.l, top: SZ.t, width: SZ.r - SZ.l, height: SZ.b - SZ.t, border: '3px dashed rgba(34,211,238,.9)'}} />
		<div style={{position: 'absolute', right: 0, top: 0, width: 150, bottom: 0, background: 'rgba(234,57,67,.18)'}} />
		<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 420, background: 'rgba(234,57,67,.18)'}} />
		<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 200, background: 'rgba(234,57,67,.18)'}} />
		<div style={{position: 'absolute', left: SZ.l + 8, top: SZ.t + 8, fontFamily: MONO, fontSize: 22, color: 'rgba(34,211,238,.95)'}}>SAFE ZONE  t200 · b420 · l60 · r150</div>
	</AbsoluteFill>
);
