import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, Sequence} from 'remotion';
import {C, MONO, SG, Grain} from './ui';
import {Item, P, cl, eo, rnd} from './time';
import CAP from './data/clip_captions.json';
const VW = 1680, VH = Math.round(1680 * (1080 - 240) / 1920), TOP = 92;
export const ClipFrame: React.FC<{it: Item; t: number; f: number}> = ({it, t, f}) => {
	const lt = t - it.s, d = it.e - it.s;
	const kin = eo(P(lt, 0, 0.3)), kout = P(lt, d - 0.28, 0.28);
	const sc = 1.07 - 0.07 * kin, blur = (1 - kin) * 14 + kout * 0;
	const whip = Math.pow(kout, 2) * -1400;
	const split = (1 - kin) * 14 + kout * 18;
	const caps = ((CAP as any)[it.id] || []) as [number, number, string][];
	const cap = caps.find(([a, b]) => lt >= a && lt < b);
	const capK = cap ? Math.min(P(lt, cap[0], 0.15), 1 - P(lt, cap[1] - 0.12, 0.12)) : 0;
	const [who, ...rest] = (it.label || '').split(' • ');
	return (
		<AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(0,240,255,.07), transparent 70%)'}} />
			<AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)', backgroundSize: '60px 60px', opacity: 0.6}} />
			<div style={{position: 'absolute', left: (1920 - VW) / 2, top: TOP, width: VW, height: VH, transform: `translateX(${whip}px) scale(${sc})`, filter: `blur(${blur + kout * 10}px)`, opacity: Math.min(1, kin * 1.4)}}>
				<div style={{position: 'absolute', inset: -2, borderRadius: 18, boxShadow: '0 0 0 1.5px rgba(255,255,255,.16), 0 40px 120px rgba(0,0,0,.8), 0 0 60px rgba(0,240,255,.08)'}} />
				<div style={{position: 'absolute', inset: 0, borderRadius: 16, overflow: 'hidden', background: '#000'}}>
					<div style={{position: 'absolute', left: 0, top: -Math.round(120 * VW / 1920), width: VW, height: Math.round(1080 * VW / 1920)}}>
						<OffthreadVideo src={staticFile(`clips/${it.id}.mp4`)} muted style={{width: '100%', height: '100%'}} />
					</div>
					{split > 0.5 && <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(255,42,60,.25), transparent 30%, transparent 70%, rgba(0,240,255,.25))', mixBlendMode: 'screen', opacity: cl(split / 14)}} />}
					<div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 120px rgba(0,0,0,.55)'}} />
					<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, background: 'linear-gradient(transparent, rgba(0,0,0,.85))'}} />
				</div>
				{/* source label */}
				<div style={{position: 'absolute', left: 22, top: 20, display: 'flex', alignItems: 'center', gap: 12, padding: '8px 16px', borderRadius: 10, background: 'rgba(7,8,11,.72)', border: '1px solid rgba(255,255,255,.14)', fontFamily: MONO, fontSize: 17, letterSpacing: 2, color: '#EAECEF'}}>
					<span style={{width: 9, height: 9, borderRadius: 5, background: C.r, boxShadow: `0 0 10px ${C.r}`, opacity: 0.55 + 0.45 * Math.sin(t * 6)}} />
					<span style={{fontWeight: 700}}>{who.toUpperCase()}</span>{rest.length ? <span style={{opacity: 0.6}}>• {rest.join(' • ').toUpperCase()}</span> : null}
				</div>
			</div>
			{/* captions */}
			{cap && <div style={{position: 'absolute', left: 0, right: 0, top: TOP + VH + 34, textAlign: 'center', opacity: capK * (1 - kout), transform: `translateY(${(1 - capK) * 8}px)`}}>
				<span style={{fontFamily: SG, fontWeight: 500, fontSize: 40, color: '#F4F5F7', padding: '8px 22px', borderRadius: 10, background: 'rgba(0,0,0,.35)', letterSpacing: 0.2}}>{cap[2]}</span>
			</div>}
			<Grain f={f} />
		</AbsoluteFill>
	);
};
