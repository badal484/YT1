import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, MONT, SG, MONO} from './theme';
import {Grain, Logo, Padlock, Shield} from './ui';

const Glow: React.FC<{col: string; x: number; y: number; r: number; o?: number}> = ({col, x, y, r, o = 0.35}) => (
	<div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', background: `radial-gradient(circle, ${col}, transparent 68%)`, opacity: o}} />
);
const stroke = '0 8px 0 #000, 0 0 3px #000, 0 0 30px rgba(0,0,0,.8)';
const GRID = {backgroundImage: 'linear-gradient(rgba(234,234,234,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(234,234,234,.06) 1px,transparent 1px)', backgroundSize: '60px 60px'};

export const Thumb: React.FC<{v: number}> = ({v}) => (
	<AbsoluteFill style={{background: '#050506', overflow: 'hidden'}}>
		{v === 1 ? (
			<>
				<AbsoluteFill style={GRID} />
				<Glow col={C.r} x={540} y={1150} r={620} o={0.55} />
				<Glow col={C.g} x={540} y={430} r={520} o={0.35} />
				{/* rising green chart behind */}
				<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
					<defs><linearGradient id="ar" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={C.g} stopOpacity="0" /><stop offset="1" stopColor={C.g} stopOpacity=".5" /></linearGradient></defs>
					<path d="M0 1080 L180 1010 L300 1040 L460 880 L600 920 L760 700 L880 740 L1080 470 L1080 1300 L0 1300Z" fill="url(#ar)" opacity={0.45} />
					<path d="M0 1080 L180 1010 L300 1040 L460 880 L600 920 L760 700 L880 740 L1080 470" stroke={C.g} strokeWidth={12} fill="none" style={{filter: `drop-shadow(0 0 20px ${C.g})`}} />
				</svg>
				{/* Elon with rim light */}
				<div style={{position: 'absolute', left: -20, top: 700, width: 900, height: 920, WebkitMaskImage: 'linear-gradient(180deg,transparent 0%,#000 7%,#000 62%,transparent 96%), linear-gradient(90deg,transparent 0%,#000 9%,#000 91%,transparent 100%)', WebkitMaskComposite: 'source-in'}}>
					<Img src={staticFile('fx/elon_cut.png')} style={{width: 900, filter: `drop-shadow(0 0 50px rgba(234,57,67,.55)) contrast(1.12) saturate(1.1)`}} />
				</div>
				<AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 72%, #050506 90%)'}} />
				{/* headline */}
				<div style={{position: 'absolute', left: 0, width: 1080, top: 205, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 64, color: C.w, letterSpacing: 1, textShadow: stroke}}>CYBERSECURITY STOCKS</div>
				<div style={{position: 'absolute', left: 0, width: 1080, top: 265, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 300, lineHeight: 1, letterSpacing: -14, background: 'linear-gradient(180deg,#d8fff0 10%,#16C784 70%)', WebkitBackgroundClip: 'text', color: 'transparent', filter: `drop-shadow(0 10px 0 #000) drop-shadow(0 0 50px ${C.g}cc)`}}>+153%</div>
				<div style={{position: 'absolute', left: 0, width: 1080, top: 585, display: 'flex', justifyContent: 'center', gap: 22, alignItems: 'center'}}>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 62, color: '#fff', textShadow: stroke}}>AI KO</div>
					<div style={{display: 'flex', gap: 10, padding: '8px 16px', background: 'rgba(0,0,0,.7)', borderRadius: 16, border: `3px solid ${C.r}`}}><Logo n="microsoft" size={56} color="brand" /><Logo n="google" size={56} /></div>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 62, color: C.r, textShadow: stroke}}>PEECHE!</div>
				</div>
				{/* quote bubble */}
				<div style={{position: 'absolute', right: 150, top: 790, transform: 'rotate(-6deg)', background: C.r, padding: '20px 26px', borderRadius: 22, boxShadow: `0 0 50px ${C.r}, 0 14px 0 #000`, border: '5px solid #fff'}}>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 52, lineHeight: 1.02, color: '#fff', textAlign: 'center'}}>"PURANE<br />LOCKS<br />SAFE NAHI!"</div>
					<div style={{position: 'absolute', left: -36, bottom: 40, width: 0, height: 0, borderTop: '26px solid transparent', borderBottom: '26px solid transparent', borderRight: '40px solid #fff'}} />
				</div>
				<div style={{position: 'absolute', left: 60, top: 1430, display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(0,0,0,.75)', padding: '14px 26px', borderRadius: 18, border: `3px solid ${C.c}`}}>
					<Shield size={56} color={C.c} />
					<div style={{fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.c, letterSpacing: 2}}>NSA ALERT · 2 DEC</div>
				</div>
			</>
		) : (
			<>
				<Img src={staticFile('fx/code_bg.jpg')} style={{position: 'absolute', left: -700, top: 0, height: 1920, filter: 'brightness(.5) hue-rotate(-10deg) blur(1.5px)'}} />
				<AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(5,5,6,.2), rgba(5,5,6,.92) 85%)'}} />
				<Glow col={C.r} x={540} y={900} r={560} o={0.7} />
				<div style={{position: 'absolute', left: 0, width: 1080, top: 215, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 112, lineHeight: 1, color: '#fff', textShadow: stroke}}>
					<span style={{color: C.c, textShadow: `0 0 40px ${C.c}, 0 8px 0 #000`}}>QUANTUM</span> HACK
				</div>
				{/* shattered lock with UPI */}
				<div style={{position: 'absolute', left: 230, top: 400}}>
					{[0, 1].map((h) => (
						<div key={h} style={{position: 'absolute', left: 0, top: 0, clipPath: h ? 'polygon(52% 0,100% 0,100% 100%,42% 100%,62% 58%,44% 40%)' : 'polygon(0 0,52% 0,44% 40%,62% 58%,42% 100%,0 100%)', transform: `translate(${h ? 50 : -50}px, ${h ? 40 : 0}px) rotate(${h ? 12 : -10}deg)`, filter: `drop-shadow(0 0 40px ${C.r}) drop-shadow(0 0 10px ${C.r})`}}>
							<Padlock size={620} color={C.r} />
						</div>
					))}
					<div style={{position: 'absolute', left: 205, top: 470, width: 210, height: 210, borderRadius: 40, background: '#0b0b0e', border: '5px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-6deg)', boxShadow: '0 0 40px rgba(255,255,255,.4)'}}><Logo n="upi" size={140} /></div>
				</div>
				{Array.from({length: 36}).map((_, i) => { const a = i * 2.4, d = 340 + (i * 53) % 260; return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * d, top: 880 + Math.sin(a) * d * 0.9, width: 18 + (i % 5) * 10, height: 12 + (i % 3) * 10, background: i % 3 ? C.r : '#fff', clipPath: 'polygon(0 0,100% 30%,60% 100%)', transform: `rotate(${i * 47}deg)`, boxShadow: `0 0 14px ${C.r}`}} />; })}
				<div style={{position: 'absolute', left: 0, width: 1080, top: 1165, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 168, lineHeight: 0.95, color: '#fff', letterSpacing: -5, textShadow: `0 10px 0 #000, 0 0 50px ${C.r}`}}>
					UPI <span style={{color: C.r}}>TOD</span><br />DEGA?
				</div>
				<div style={{position: 'absolute', left: 0, width: 1080, top: 1500, display: 'flex', justifyContent: 'center', gap: 26}}>
					{['whatsapp', 'bitcoin'].map((n) => <div key={n} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 22px', background: 'rgba(0,0,0,.75)', border: `3px solid ${C.o}`, borderRadius: 18}}><Logo n={n} size={50} /><span style={{fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.o}}>{n === 'whatsapp' ? 'WHATSAPP' : 'BITCOIN'}</span></div>)}
				</div>
			</>
		)}
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 48%, transparent 55%, rgba(0,0,0,.75) 100%)'}} />
		<Grain t={0} amt={0.035} />
	</AbsoluteFill>
);
