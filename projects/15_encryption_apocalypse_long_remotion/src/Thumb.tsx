import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {EffectComposer, Bloom} from '@react-three/postprocessing';
import {useThree} from '@react-three/fiber';
import {Globe, Floor} from './S01';
import {C} from './theme';
import {Lock, Hacker} from './kit';
import {Logo} from './Logo';
import {rnd} from './time';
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
		{v === 5 && <>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 40% 60% at 15% 60%, rgba(255,42,60,.45), transparent 70%), radial-gradient(ellipse 45% 65% at 80% 30%, rgba(255,42,60,.35), transparent 70%), radial-gradient(ellipse 30% 40% at 50% 55%, rgba(0,240,255,.25), transparent 70%), #040407'}} />
			{/* matrix rain */}
			{Array.from({length: 46}).map((_, i) => <div key={'m' + i} style={{position: 'absolute', left: i * 42, top: -40 + rnd(i) * 300, fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: 20, lineHeight: '22px', color: 'rgba(255,42,60,.28)', writingMode: 'vertical-rl'}}>{Array.from({length: 40}).map((_, j) => rnd(i * 40 + j) > 0.5 ? '1' : '0').join('')}</div>)}
			{/* giant hooded hacker */}
			<div style={{position: 'absolute', left: 1180, top: -60, opacity: 0.95}}><Hacker size={860} color={C.r} /></div>
			<div style={{position: 'absolute', left: 1180 + 860 * 0.38, top: -60 + 860 * 0.46, width: 860 * 0.09, height: 860 * 0.03, borderRadius: 20, background: '#FF2A3C', boxShadow: '0 0 40px 12px #FF2A3C'}} />
			<div style={{position: 'absolute', left: 1180 + 860 * 0.53, top: -60 + 860 * 0.46, width: 860 * 0.09, height: 860 * 0.03, borderRadius: 20, background: '#FF2A3C', boxShadow: '0 0 40px 12px #FF2A3C'}} />
			{/* lightning */}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{[[1180, 400, 1000, 470], [1200, 300, 1090, 200], [1220, 520, 1110, 640]].map(([x1, y1, x2, y2], i) => <polyline key={i} points={`${x1},${y1} ${(x1 + x2) / 2 + 30},${(y1 + y2) / 2 - 30} ${(x1 + x2) / 2 - 20},${(y1 + y2) / 2 + 10} ${x2},${y2}`} fill="none" stroke="#00F0FF" strokeWidth="6" style={{filter: 'drop-shadow(0 0 12px #00F0FF) drop-shadow(0 0 24px #00F0FF)'}} />)}
			</svg>
			{/* phone */}
			<div style={{position: 'absolute', left: 700, top: 110, transform: 'rotate(-9deg)', filter: 'drop-shadow(0 0 50px rgba(255,42,60,.7))'}}>
				<div style={{width: 440, height: 900, borderRadius: 64, background: '#0A0B0F', border: '6px solid #C9CDD4', boxShadow: 'inset 0 0 0 10px #000, 0 40px 120px rgba(0,0,0,.9)', position: 'relative', overflow: 'hidden'}}>
					<div style={{position: 'absolute', inset: 10, borderRadius: 54, background: 'linear-gradient(180deg,#3A0008,#120004 55%,#050003)'}} />
					<div style={{position: 'absolute', top: 26, left: 170, width: 100, height: 30, borderRadius: 15, background: '#000'}} />
					<div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: 26, color: '#FF8A94', letterSpacing: 3}}>ACCOUNT BALANCE</div>
					<div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 900, fontSize: 124, color: '#fff', textShadow: '0 0 40px #FF2A3C'}}>₹0.00</div>
					<div style={{position: 'absolute', top: 360, left: 50, right: 50, padding: '18px 0', borderRadius: 18, background: '#FF2A3C', textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 52, color: '#fff', boxShadow: '0 0 50px #FF2A3C'}}>HACKED</div>
					{['−₹1,20,000', '−₹49,999', '−₹85,000', '−₹2,00,000'].map((a, i) => <div key={a} style={{position: 'absolute', top: 500 + i * 92, left: 36, right: 36, height: 76, borderRadius: 16, background: 'rgba(255,255,255,.07)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px', fontFamily: 'Inter', fontWeight: 800, fontSize: 34, color: '#FF5A68'}}><span style={{fontFamily: 'JetBrains Mono', fontSize: 22, color: '#9AA0AA'}}>DEBITED</span>{a}</div>)}
					{/* cracks */}
					<svg width={440} height={900} style={{position: 'absolute', inset: 0}}>
						{[[300, 250], [120, 620], [380, 700], [60, 300], [250, 880], [430, 420]].map(([x, y], i) => <line key={i} x1={260} y1={430} x2={x} y2={y} stroke="rgba(255,255,255,.75)" strokeWidth={2.5} />)}
						{[[260, 430, 330, 470], [260, 430, 200, 380], [300, 250, 360, 230], [120, 620, 70, 640], [380, 700, 420, 760]].map(([a, b, c, d], i) => <line key={'c' + i} x1={a} y1={b} x2={c} y2={d} stroke="rgba(255,255,255,.6)" strokeWidth={2} />)}
						<circle cx={260} cy={430} r={26} fill="none" stroke="rgba(255,255,255,.8)" strokeWidth={3} />
					</svg>
				</div>
			</div>
			{/* flying notifications */}
			{[['⚠', 'UPI PIN changed', 1180, 690, 6], ['!', 'New device login', 1230, 800, -4]].map(([ic, t, x, y, r]) => <div key={t as string} style={{position: 'absolute', left: x as number, top: y as number, transform: `rotate(${r}deg)`, padding: '18px 30px', borderRadius: 22, background: 'rgba(20,22,28,.95)', border: '2px solid #FF2A3C', boxShadow: '0 0 40px rgba(255,42,60,.7)', fontFamily: 'Inter', fontWeight: 800, fontSize: 40, color: '#fff', display: 'flex', gap: 18, alignItems: 'center'}}><span style={{width: 48, height: 48, borderRadius: 24, background: '#FF2A3C', display: 'grid', placeItems: 'center', fontSize: 32}}>!</span>{t}</div>)}
			{Array.from({length: 22}).map((_, i) => <div key={'s' + i} style={{position: 'absolute', left: 620 + rnd(i * 7) * 700, top: 60 + rnd(i * 3) * 900, width: 14 + rnd(i) * 36, height: 8 + rnd(i + 1) * 22, background: 'linear-gradient(135deg, rgba(255,255,255,.95), rgba(255,255,255,.2))', clipPath: 'polygon(0 0, 100% 30%, 60% 100%)', transform: `rotate(${rnd(i + 4) * 360}deg)`, boxShadow: '0 0 16px #fff'}} />)}
		</>}
		{v === 6 && <>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 40% 60% at 15% 60%, rgba(255,42,60,.45), transparent 70%), radial-gradient(ellipse 45% 65% at 80% 30%, rgba(255,42,60,.35), transparent 70%), radial-gradient(ellipse 30% 40% at 50% 55%, rgba(0,240,255,.25), transparent 70%), #040407'}} />
			{/* matrix rain */}
			{Array.from({length: 46}).map((_, i) => <div key={'m' + i} style={{position: 'absolute', left: i * 42, top: -40 + rnd(i) * 300, fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: 20, lineHeight: '22px', color: 'rgba(255,42,60,.28)', writingMode: 'vertical-rl'}}>{Array.from({length: 40}).map((_, j) => rnd(i * 40 + j) > 0.5 ? '1' : '0').join('')}</div>)}
			{/* giant hooded hacker */}
			<div style={{position: 'absolute', left: 560, top: -120, opacity: 0.9}}><Hacker size={800} color={C.r} /></div>
			<div style={{position: 'absolute', left: 560 + 800 * 0.38, top: -120 + 800 * 0.46, width: 800 * 0.09, height: 800 * 0.03, borderRadius: 20, background: '#FF2A3C', boxShadow: '0 0 40px 12px #FF2A3C'}} />
			<div style={{position: 'absolute', left: 560 + 800 * 0.53, top: -120 + 800 * 0.46, width: 800 * 0.09, height: 800 * 0.03, borderRadius: 20, background: '#FF2A3C', boxShadow: '0 0 40px 12px #FF2A3C'}} />
			{/* lightning */}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{[[740, 520, 560, 600], [1160, 480, 1360, 560], [1130, 700, 1340, 800]].map(([x1, y1, x2, y2], i) => <polyline key={i} points={`${x1},${y1} ${(x1 + x2) / 2 + 30},${(y1 + y2) / 2 - 30} ${(x1 + x2) / 2 - 20},${(y1 + y2) / 2 + 10} ${x2},${y2}`} fill="none" stroke="#00F0FF" strokeWidth="6" style={{filter: 'drop-shadow(0 0 12px #00F0FF) drop-shadow(0 0 24px #00F0FF)'}} />)}
			</svg>
			{/* phone */}
			<div style={{position: 'absolute', left: 760, top: 360, transform: 'rotate(-8deg) scale(.78)', transformOrigin: 'top left', filter: 'drop-shadow(0 0 50px rgba(255,42,60,.7))'}}>
				<div style={{width: 440, height: 900, borderRadius: 64, background: '#0A0B0F', border: '6px solid #C9CDD4', boxShadow: 'inset 0 0 0 10px #000, 0 40px 120px rgba(0,0,0,.9)', position: 'relative', overflow: 'hidden'}}>
					<div style={{position: 'absolute', inset: 10, borderRadius: 54, background: 'linear-gradient(180deg,#3A0008,#120004 55%,#050003)'}} />
					<div style={{position: 'absolute', top: 26, left: 170, width: 100, height: 30, borderRadius: 15, background: '#000'}} />
					<div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: 26, color: '#FF8A94', letterSpacing: 3}}>ACCOUNT BALANCE</div>
					<div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 900, fontSize: 124, color: '#fff', textShadow: '0 0 40px #FF2A3C'}}>₹0.00</div>
					<div style={{position: 'absolute', top: 360, left: 50, right: 50, padding: '18px 0', borderRadius: 18, background: '#FF2A3C', textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 52, color: '#fff', boxShadow: '0 0 50px #FF2A3C'}}>HACKED</div>
					{['−₹1,20,000', '−₹49,999', '−₹85,000', '−₹2,00,000'].map((a, i) => <div key={a} style={{position: 'absolute', top: 500 + i * 92, left: 36, right: 36, height: 76, borderRadius: 16, background: 'rgba(255,255,255,.07)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px', fontFamily: 'Inter', fontWeight: 800, fontSize: 34, color: '#FF5A68'}}><span style={{fontFamily: 'JetBrains Mono', fontSize: 22, color: '#9AA0AA'}}>DEBITED</span>{a}</div>)}
					{/* cracks */}
					<svg width={440} height={900} style={{position: 'absolute', inset: 0}}>
						{[[300, 250], [120, 620], [380, 700], [60, 300], [250, 880], [430, 420]].map(([x, y], i) => <line key={i} x1={260} y1={430} x2={x} y2={y} stroke="rgba(255,255,255,.75)" strokeWidth={2.5} />)}
						{[[260, 430, 330, 470], [260, 430, 200, 380], [300, 250, 360, 230], [120, 620, 70, 640], [380, 700, 420, 760]].map(([a, b, c, d], i) => <line key={'c' + i} x1={a} y1={b} x2={c} y2={d} stroke="rgba(255,255,255,.6)" strokeWidth={2} />)}
						<circle cx={260} cy={430} r={26} fill="none" stroke="rgba(255,255,255,.8)" strokeWidth={3} />
					</svg>
				</div>
			</div>
			{Array.from({length: 22}).map((_, i) => <div key={'s' + i} style={{position: 'absolute', left: 620 + rnd(i * 7) * 700, top: 60 + rnd(i * 3) * 900, width: 14 + rnd(i) * 36, height: 8 + rnd(i + 1) * 22, background: 'linear-gradient(135deg, rgba(255,255,255,.95), rgba(255,255,255,.2))', clipPath: 'polygon(0 0, 100% 30%, 60% 100%)', transform: `rotate(${rnd(i + 4) * 360}deg)`, boxShadow: '0 0 16px #fff'}} />)}
		</>}
		{v === 4 && <>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 45% 70% at 18% 55%, rgba(255,42,60,.38), transparent 70%), radial-gradient(ellipse 50% 70% at 78% 45%, rgba(0,240,255,.30), transparent 70%), #05060A'}} />
			<div style={{position: 'absolute', inset: 0, perspective: 900}}><div style={{position: 'absolute', left: -600, right: -600, top: 760, height: 900, transform: 'rotateX(72deg)', backgroundImage: 'linear-gradient(rgba(0,240,255,.35) 2px, transparent 2px), linear-gradient(90deg, rgba(0,240,255,.35) 2px, transparent 2px)', backgroundSize: '90px 90px'}} /></div>
			{Array.from({length: 70}).map((_, i) => <div key={i} style={{position: 'absolute', left: 900 + rnd(i) * 1000, top: rnd(i + 50) * 1000, fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: 14 + rnd(i + 9) * 22, color: i % 4 ? 'rgba(0,240,255,.5)' : 'rgba(255,42,60,.7)'}}>{rnd(i + 3) > 0.5 ? '1' : '0'}</div>)}
			{/* giant lock */}
			<div style={{position: 'absolute', left: 1040, top: 70, transform: 'rotate(8deg)'}}>
				<svg width={720} height={860} viewBox="0 0 100 120" style={{overflow: 'visible', filter: 'drop-shadow(0 0 30px rgba(0,240,255,.8)) drop-shadow(0 30px 60px rgba(0,0,0,.9))'}}>
					<defs><linearGradient id="lb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1B2230" /><stop offset="1" stopColor="#07090E" /></linearGradient></defs>
					<path d="M28 56 V36 a22 22 0 0 1 44 0 V40" fill="none" stroke="#00F0FF" strokeWidth="9" strokeLinecap="round" transform="rotate(-24 28 56) translate(-2 -10)" />
					<rect x="12" y="52" width="76" height="62" rx="11" fill="url(#lb)" stroke="#00F0FF" strokeWidth="4" />
					<path d="M58 52 L52 66 L60 74 L48 90 L55 100 L46 114" fill="none" stroke="#FF2A3C" strokeWidth="2.6" style={{filter: 'drop-shadow(0 0 4px #FF2A3C)'}} />
					<path d="M52 66 L40 70 M60 74 L72 80 M48 90 L36 96" fill="none" stroke="#FF2A3C" strokeWidth="1.6" />
				</svg>
				
			</div>
			{Array.from({length: 18}).map((_, i) => <div key={'s' + i} style={{position: 'absolute', left: 1150 + rnd(i * 7) * 700, top: 80 + rnd(i * 3) * 820, width: 18 + rnd(i) * 40, height: 10 + rnd(i + 1) * 26, background: 'linear-gradient(135deg, rgba(0,240,255,.9), rgba(255,255,255,.3))', clipPath: 'polygon(0 0, 100% 30%, 60% 100%)', transform: `rotate(${rnd(i + 4) * 360}deg)`, boxShadow: '0 0 20px #00F0FF'}} />)}
		</>}
	</AbsoluteFill>
);
