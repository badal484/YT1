import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Item, LN, P} from './time';
import {C, Grain, Vignette} from './ui';
import {A, B, Cc, D} from './S05a';
import {Em, F, G} from './S05b';
import {H, I, J, K, Lx} from './S05c';
const L = (i: number) => LN('seg_05', i).s;
export const S05: React.FC<{it: Item; t: number; f: number}> = ({it, t, f}) => {
	const ch: [number, number, React.ReactNode][] = [
		[it.s, L(8), <A t={t} />], [L(8), L(16), <B t={t} f={f} />], [L(16), L(20), <Cc t={t} f={f} />], [L(20), L(28), <D t={t} f={f} />],
		[L(28), L(30), <Em t={t} />], [L(30), L(39), <F t={t} f={f} />], [L(39), L(60), <G t={t} f={f} />], [L(60), L(77), <H t={t} f={f} />],
		[L(77), L(79), <I t={t} />], [L(79), L(85), <J t={t} f={f} />], [L(85), L(99), <K t={t} f={f} />], [L(99), it.e + 1, <Lx t={t} f={f} />],
	];
	return (
		<AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
			<AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)', backgroundSize: '80px 80px', backgroundPosition: `0 ${(t * 10) % 80}px`}} />
			{ch.map(([a, b, el], i) => {
				if (t < a - 0.35 || t > b + 0.35) return null;
				const o = Math.min(P(t, a - 0.3, 0.4), 1 - P(t, b - 0.1, 0.35)) * (1 - P(t, it.e - 0.25, 0.25));
				return <AbsoluteFill key={i} style={{opacity: o, transform: `scale(${1.03 - 0.03 * P(t, a - 0.3, 0.6)})`}}>{el}</AbsoluteFill>;
			})}
			<Vignette k={0.6} />
			<Grain f={f} />
		</AbsoluteFill>
	);
};
