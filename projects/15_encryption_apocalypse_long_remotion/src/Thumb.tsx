import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {EffectComposer, Bloom} from '@react-three/postprocessing';
import {useThree} from '@react-three/fiber';
import {Globe, Floor} from './S01';
import {C} from './theme';
import {Lock} from './kit';
const Cam: React.FC<{x: number}> = ({x}) => {const {camera} = useThree(); camera.position.set(x, 0.9, 7.6); camera.lookAt(x, 0.2, 0); return null;};
export const Thumb: React.FC<{v: number}> = ({v}) => (
	<AbsoluteFill style={{background: C.bg}}>
		{v === 1 && <>
			<ThreeCanvas width={1920} height={1080} linear={false} gl={{antialias: true, preserveDrawingBuffer: true}} camera={{fov: 40}}>
				<color attach="background" args={[C.bg]} /><Cam x={-1.6} />
				<Globe t={14} t0={6} red={1} /><Floor t={0} />
				<EffectComposer multisampling={0}><Bloom intensity={1.4} luminanceThreshold={0.3} mipmapBlur /></EffectComposer>
			</ThreeCanvas>
		</>}
		{v === 2 && <>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 50% 60% at 62% 50%, rgba(0,240,255,.25), transparent 70%)'}} />
			<AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(0,240,255,.09) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(0,240,255,.09) 1.5px, transparent 1.5px)', backgroundSize: '70px 70px'}} />
			<div style={{position: 'absolute', left: 1080, top: 150, transform: 'rotate(-12deg)'}}><Lock size={560} open={1} color={C.r} glow /></div>
			{Array.from({length: 26}).map((_, i) => <div key={i} style={{position: 'absolute', left: 1000 + ((i * 137) % 800), top: 120 + ((i * 263) % 840), width: 26 + (i % 5) * 10, height: 6 + (i % 3) * 4, background: i % 2 ? C.r : C.cy, transform: `rotate(${i * 47}deg)`, opacity: 0.8, boxShadow: `0 0 18px ${i % 2 ? C.r : C.cy}`}} />)}
		</>}
		{v === 3 && <>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 70% at 70% 60%, rgba(22,199,132,.22), transparent 70%)'}} />
			<div style={{position: 'absolute', left: 900, bottom: 0, display: 'flex', alignItems: 'flex-end', gap: 50, perspective: 1200}}>
				{[[120, C.r], [160, C.r], [560, C.g], [760, C.g], [960, C.g]].map(([h, col], i) => <div key={i} style={{width: 150, height: h as number, background: `linear-gradient(0deg, ${col}33, ${col})`, borderRadius: '12px 12px 0 0', boxShadow: `0 0 60px ${col}88`}} />)}
			</div>
			<svg width={1920} height={1080} style={{position: 'absolute'}}><path d="M880 1000 L1100 880 L1250 920 L1450 600 L1600 650 L1860 120" fill="none" stroke="#EAECEF" strokeWidth={10} style={{filter: 'drop-shadow(0 0 16px #16C784)'}} /><path d="M1860 120 l-70 10 M1860 120 l-10 70" stroke="#EAECEF" strokeWidth={10} strokeLinecap="round" /></svg>
		</>}
	</AbsoluteFill>
);
