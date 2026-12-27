import React from 'react';
import {C, MONT, MONO, SG} from './theme';
import {P, eo, cl, rnd, lerp} from './time';
export const Lock: React.FC<{size?: number; open?: number; color?: string; glow?: boolean}> = ({size = 120, open = 0, color = C.w, glow}) => (
	<svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={{overflow: 'visible', filter: glow ? `drop-shadow(0 0 14px ${color})` : undefined}}>
		<path d={`M28 ${58 - open * 22} V${38 - open * 22} a22 22 0 0 1 44 0 V${58 - (open > 0.5 ? 18 : 0)}`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" transform={open ? `rotate(${-open * 0} 72 58)` : undefined} />
		<rect x="14" y="54" width="72" height="58" rx="10" fill="rgba(10,12,16,.9)" stroke={color} strokeWidth="6" />
		<circle cx="50" cy="78" r="7" fill={color} /><rect x="47" y="80" width="6" height="16" rx="3" fill={color} />
	</svg>
);
export const Key: React.FC<{size?: number; color?: string}> = ({size = 100, color = C.au}) => (
	<svg width={size} height={size * 0.5} viewBox="0 0 100 50" style={{filter: `drop-shadow(0 0 12px ${color})`}}><circle cx="20" cy="25" r="15" fill="none" stroke={color} strokeWidth="7" /><path d="M35 25H92M78 25v13M90 25v10" stroke={color} strokeWidth="7" strokeLinecap="round" /></svg>
);
export const Phone: React.FC<{w?: number; children?: React.ReactNode}> = ({w = 240, children}) => (
	<div style={{width: w, height: w * 2.02, borderRadius: w * 0.16, border: '3px solid rgba(234,236,239,.7)', background: 'linear-gradient(160deg,#151820,#0A0C10)', boxShadow: '0 30px 80px rgba(0,0,0,.7), inset 0 0 0 6px #050608', position: 'relative', overflow: 'hidden'}}>
		<div style={{position: 'absolute', top: 14, left: '50%', width: w * 0.3, height: 14, marginLeft: -w * 0.15, borderRadius: 7, background: '#000'}} />
		{children}
	</div>
);
export const QR: React.FC<{size: number; seed?: number; color?: string}> = ({size, seed = 3, color = '#EAECEF'}) => {
	const n = 25, c = size / n; const cells: React.ReactNode[] = [];
	const finder = (x: number, y: number) => x < 7 && y < 7 || x >= n - 7 && y < 7 || x < 7 && y >= n - 7;
	for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
		let on = rnd(x * 31 + y * 7 + seed) > 0.52;
		if (finder(x, y)) {const fx = x < 7 ? x : x - (n - 7), fy = y < 7 ? y : y - (n - 7); on = fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4);}
		else if ((x === 7 || y === 7 || x === n - 8 || y === n - 8) && (x < 8 || x > n - 9) && (y < 8 || y > n - 9)) on = false;
		if (on) cells.push(<rect key={x + '_' + y} x={x * c} y={y * c} width={c + 0.3} height={c + 0.3} fill={color} />);
	}
	return <svg width={size} height={size}>{cells}</svg>;
};
export const Hacker: React.FC<{size?: number; color?: string}> = ({size = 160, color = C.r}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{filter: `drop-shadow(0 0 16px ${color})`}}>
		<path d="M50 8c-20 0-32 16-32 36v8c0 6-6 10-10 14v26h84V66c-4-4-10-8-10-14v-8c0-20-12-36-32-36z" fill="#0B0C10" stroke={color} strokeWidth="3" />
		<path d="M32 50c0-14 8-24 18-24s18 10 18 24c0 10-8 16-18 16s-18-6-18-16z" fill="#000" />
		<rect x="38" y="46" width="9" height="3" rx="1.5" fill={color} /><rect x="53" y="46" width="9" height="3" rx="1.5" fill={color} />
	</svg>
);
export const Head: React.FC<{t: number; at: number; text: React.ReactNode; top?: number; size?: number; out?: number; color?: string; sub?: React.ReactNode}> = ({t, at, text, top = 90, size = 72, out = 1e9, color = C.w, sub}) => {
	const k = eo(P(t, at, 0.45)) * (1 - P(t, out - 0.3, 0.3)); if (k <= 0) return null;
	return <div style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 24}px)`}}>
		<div style={{fontFamily: MONT, fontWeight: 900, fontSize: size, color, letterSpacing: 1, lineHeight: 1.1, textShadow: '0 6px 30px rgba(0,0,0,.8)'}}>{text}</div>
		{sub && <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 5, color: C.s, marginTop: 14}}>{sub}</div>}
	</div>;
};
export const Chip: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({children, color = C.cy, style}) => (
	<div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '12px 24px', borderRadius: 14, border: `2px solid ${color}`, background: 'rgba(10,12,16,.85)', fontFamily: SG, fontWeight: 700, fontSize: 30, color: C.w, boxShadow: `0 0 30px ${color}33`, ...style}}>{children}</div>
);
/** chapter visibility with crossfade */
export const vis = (t: number, a: number, b: number, fi = 0.4, fo = 0.4) => Math.min(P(t, a - fi * 0.5, fi), 1 - P(t, b - fo * 0.5, fo));
export const digits = (n: number, seed: number) => {let s = ''; for (let i = 0; i < n; i++) s += Math.floor(rnd(i * 13.7 + seed) * 10); return s;};
