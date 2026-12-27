import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {CUES, P, cl, shot, lerp} from './time';
import {VFX, Background, Grain, Vignette, Captions, Particles, Scanlines, Flash, Guides, impactK} from './ui';
import {Bars, Hook} from './scenes/S1';
import {Doc, Chart, XCard, Radar} from './scenes/S2';
import {Quantum, Locks, Harvest} from './scenes/S3';
import {Domino, Punch} from './scenes/S4';

const TINT: Record<string, string> = {bars: '#16C78410', hook: '#22D3EE10', doc: '#EA394312', chart: '#16C78412', xcard: '#22D3EE0c', radar: '#EA394316', quantum: '#22D3EE18', locks: '#EA39430f', harvest: '#FF7A0012', domino: '#16C7840f', punch: '#16C78412'};
export const Short: React.FC<{vfx: boolean; guides: boolean}> = ({vfx, guides}) => {
	const f = useCurrentFrame();
	const t = f / 30;
	const cur = CUES.shots.find((s) => t >= s.a && t < s.b) || CUES.shots[CUES.shots.length - 1];
	const bo = shot('blackout');
	const dark = t >= bo.a - 0.05 && t < bo.b + 0.1 ? 1 - Math.max(P(t, bo.b - 0.02, 0.12), 0) : 0;
	const ik = impactK(t);
	return (
		<VFX.Provider value={vfx}>
			<AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
				<Background t={t} tint={TINT[cur.n] || 'transparent'} />
				{vfx && <Particles t={t} n={60} col={cur.n === 'harvest' ? C.o : cur.n === 'radar' || cur.n === 'locks' ? C.r : cur.n === 'domino' || cur.n === 'bars' ? C.g : C.c} />}
				<AbsoluteFill style={vfx ? {transform: `scale(${1 + 0.02 * ik})`} : undefined}>
					<Bars t={t} /><Hook t={t} /><Doc t={t} /><Chart t={t} /><XCard t={t} /><Radar t={t} />
					<Quantum t={t} /><Locks t={t} /><Harvest t={t} /><Domino t={t} /><Punch t={t} />
				</AbsoluteFill>
				<Captions t={t} hide={(x) => x >= shot('punch').a - 0.05} />
				{vfx && <Scanlines t={t} />}
				{vfx && <Flash t={t} />}
				<Vignette k={t >= shot('punch').a ? 1.4 : 1} />
				{dark > 0 && <AbsoluteFill style={{background: '#000', opacity: cl(dark) * 0.92}} />}
				<Grain t={t} amt={0.03} />
				{guides && <Guides />}
			</AbsoluteFill>
		</VFX.Provider>
	);
};
