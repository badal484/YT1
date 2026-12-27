import React from 'react';
import {AbsoluteFill, useCurrentFrame, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {World, impactK} from './World';
import {Hud} from './Hud';
import {T, P, SCENES, rnd, cl} from './time';
import {SZ, MONO} from './theme';

const Guides: React.FC = () => (
	<AbsoluteFill style={{pointerEvents: 'none'}}>
		<div style={{position: 'absolute', left: SZ.l, top: SZ.t, width: SZ.r - SZ.l, height: SZ.b - SZ.t, border: '3px dashed rgba(0,240,255,.9)'}} />
		{[{left: 0, right: 0, top: 0, height: 210}, {left: 0, right: 0, bottom: 0, height: 430}, {right: 0, top: 0, bottom: 0, width: 155}].map((s, i) => <div key={i} style={{position: 'absolute', background: 'rgba(255,42,60,.2)', ...s}} />)}
		<div style={{position: 'absolute', left: SZ.l + 8, top: SZ.t + 6, fontFamily: MONO, fontSize: 20, color: '#00F0FF'}}>SAFE ZONE t210 · b430 · l60 · r155</div>
	</AbsoluteFill>
);
export const Short2: React.FC<{guides: boolean; clean?: boolean}> = ({guides, clean}) => {
	const f = useCurrentFrame(); const t = f / 30;
	const ik = impactK(t);
	let tr = 0; for (const [, a] of SCENES.slice(1)) { const d = t - a; if (d > -0.12 && d < 0.25) tr = Math.max(tr, d < 0 ? (d + 0.12) / 0.12 : 1 - d / 0.25); }
	const qrFlash = t > T.open - 0.1 && t < T.open + 0.5 ? (t < T.open + 0.2 ? P(t, T.open - 0.1, 0.3) : 1 - P(t, T.open + 0.2, 0.3)) : 0;
	const dark2 = t > T.pause2 - 0.02 && t < T.isliye + 0.1 ? 1 - P(t, T.isliye - 0.05, 0.25) : 0;
	return (
		<AbsoluteFill style={{background: '#07080B'}}>
			<ThreeCanvas width={1080} height={1920} linear={false} dpr={0.62} gl={{antialias: true, preserveDrawingBuffer: true}} camera={{fov: 42, near: 0.05, far: 120, position: [0, 0, 8]}}>
				<World />
			</ThreeCanvas>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 70% at 50% 45%, transparent 55%, rgba(0,0,0,.55) 100%)'}} />
			{!clean && <Hud t={t} />}
			{qrFlash > 0 && <AbsoluteFill style={{background: '#ffffff', opacity: qrFlash * 0.85}} />}
			{tr > 0 && <AbsoluteFill style={{background: 'radial-gradient(circle, rgba(0,240,255,.55), rgba(255,255,255,.15) 60%)', opacity: tr * 0.55, mixBlendMode: 'screen'}} />}
			{ik > 0.05 && <AbsoluteFill style={{background: '#fff', opacity: ik * 0.12, mixBlendMode: 'screen'}} />}
			{dark2 > 0 && <AbsoluteFill style={{background: '#000', opacity: dark2 * 0.85}} />}
			<AbsoluteFill style={{backgroundImage: `url(${staticFile('fx/noise.png')})`, backgroundPosition: `${(rnd(f) * 512) | 0}px ${(rnd(f + 9) * 512) | 0}px`, opacity: 0.08, mixBlendMode: 'overlay'}} />
			{guides && <Guides />}
		</AbsoluteFill>
	);
};
