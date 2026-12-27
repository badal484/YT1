import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {C, MONT, MONO, SG} from './theme';
import {P, cl, eo, rnd} from './time';
export const Grain: React.FC<{f: number; o?: number}> = ({f, o = 0.03}) => (
	<AbsoluteFill style={{backgroundImage: `url(${staticFile('fx/noise.png')})`, backgroundPosition: `${(rnd(f) * 512) | 0}px ${(rnd(f + 7) * 512) | 0}px`, opacity: o * 2.6, mixBlendMode: 'overlay', pointerEvents: 'none'}} />
);
export const Vignette: React.FC<{k?: number}> = ({k = 0.7}) => <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 70% at 50% 50%, transparent 50%, rgba(0,0,0,${k}) 100%)`}} />;
export const Kicker: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({children, color = C.cy, style}) => (
	<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 6, color, textTransform: 'uppercase', ...style}}>{children}</div>
);
/** typewriter with block cursor */
export const Type: React.FC<{t: number; at: number; text: string; cps?: number; style?: React.CSSProperties; cursor?: boolean}> = ({t, at, text, cps = 40, style, cursor = true}) => {
	const n = Math.floor(cl((t - at) * cps, 0, text.length));
	return <span style={style}>{text.slice(0, n)}{cursor && n < text.length && t > at ? <span style={{opacity: Math.floor(t * 4) % 2 ? 1 : 0.2}}>▌</span> : null}</span>;
};
/** chromatic-split text glitch for d seconds after `at` */
export const GlitchText: React.FC<{t: number; at: number; d?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({t, at, d = 0.35, children, style}) => {
	const g = t > at && t < at + d ? 1 - (t - at) / d : 0; const j = g * (rnd(Math.floor(t * 30)) - 0.5) * 26;
	return (
		<div style={{position: 'relative', ...style}}>
			{g > 0 && <div style={{position: 'absolute', inset: 0, transform: `translate(${j + 6 * g}px,0)`, color: C.r, mixBlendMode: 'screen', opacity: 0.8}}>{children}</div>}
			{g > 0 && <div style={{position: 'absolute', inset: 0, transform: `translate(${-j - 6 * g}px,0)`, color: C.cy, mixBlendMode: 'screen', opacity: 0.8}}>{children}</div>}
			<div style={{position: 'relative', transform: `translate(${j * 0.3}px,0)`}}>{children}</div>
		</div>
	);
};
export const Source: React.FC<{text: string; o?: number}> = ({text, o = 1}) => (
	<div style={{position: 'absolute', left: 80, bottom: 46, fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: 'rgba(234,236,239,.55)', opacity: o}}>SOURCE • {text}</div>
);
export const Glass: React.FC<{style?: React.CSSProperties; children?: React.ReactNode; accent?: string}> = ({style, children, accent = 'rgba(255,255,255,.14)'}) => (
	<div style={{background: 'linear-gradient(160deg, rgba(24,27,34,.78), rgba(10,11,15,.86))', border: `1.5px solid ${accent}`, borderRadius: 22, boxShadow: '0 30px 80px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.08)', backdropFilter: 'blur(14px)', ...style}}>{children}</div>
);
export const pop = (t: number, at: number, d = 0.45) => eo(P(t, at, d));
export {MONT, MONO, SG, C};
