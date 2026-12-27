import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Item, LN, WL, P, cl, eo, eio, lerp, rnd} from './time';
import {C, MONT, MONO, SG, Grain, Vignette, GlitchText, Kicker, Glass, Type, pop} from './ui';
import {Lock, Key, Head, Chip, vis} from './kit';
const S = 'seg_07'; const L = (i: number) => LN(S, i).s; const w = (i: number, x: string, n = 0) => WL(S, i, x, n);
const Card: React.FC<{t: number; at: number; n: string; title: string; sub: string; col: string; x: number; active: boolean}> = ({t, at, n, title, sub, col, x, active}) => {
	const k = eo(P(t, at, 0.6));
	return <div style={{position: 'absolute', left: x, top: active ? 300 : 340, width: 500, opacity: k * (active ? 1 : 0.45), transform: `translateY(${(1 - k) * 60}px) scale(${active ? 1.04 : 0.96})`, transition: 'none'}}>
		<Glass accent={active ? col : 'rgba(255,255,255,.12)'} style={{padding: '44px 40px', minHeight: 380, boxShadow: active ? `0 0 70px ${col}44, 0 40px 100px rgba(0,0,0,.6)` : undefined}}>
			<div style={{fontFamily: MONO, fontWeight: 800, fontSize: 34, color: col}}>{n}</div>
			<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: C.w, marginTop: 16, lineHeight: 1.1}}>{title}</div>
			<div style={{height: 2, background: `${col}66`, margin: '24px 0'}} />
			<div style={{fontFamily: SG, fontWeight: 600, fontSize: 30, color: '#C9CDD4', lineHeight: 1.35}}>{sub}</div>
		</Glass>
	</div>;
};
export const S07: React.FC<{it: Item; t: number; f: number}> = ({it, t, f}) => {
	const surge = vis(t, it.s, L(5)); const three = vis(t, L(5), L(13)); const y2k = vis(t, L(13), L(19)); const fnd = vis(t, L(19), L(27)); const sect = vis(t, L(27), L(29)); const fin = P(t, L(29) - 0.4, 0.6);
	const active = t < L(10) ? 0 : t < L(19) ? 1 : 2;
	const yr = t < w(14, '99') ? '1998' : t < w(14, '00') ? '1999' : '2000';
	const cards = [
		{at: L(7), n: '01 •', title: 'INVESTORS', sub: 'Cybersecurity = Mandatory Survival Infrastructure', col: C.g},
		{at: L(10), n: '02 •', title: 'IT & TECH SERVICES', sub: "Post-Quantum Migration = India's Mini Y2K", col: C.cy},
		{at: L(19), n: '03 •', title: 'FOUNDERS & BUILDERS', sub: 'CERT-In Lock Discovery, Mapping & Migration SaaS', col: C.au},
	];
	return (
		<AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
			{surge > 0 && <AbsoluteFill style={{opacity: surge}}>
				<svg width={1920} height={1080} style={{position: 'absolute'}}>
					<defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.g} stopOpacity=".45" /><stop offset="1" stopColor={C.g} stopOpacity="0" /></linearGradient></defs>
					{(() => {const k = eo(P(t, it.s + 0.2, 3)); let d = 'M100 900'; const n = 80; for (let i = 1; i <= n * k; i++) {const x = 100 + (i / n) * 1720; const y = 900 - Math.pow(i / n, 2.2) * 620 + Math.sin(i * 1.7) * 14 + (rnd(i) - 0.5) * 20; d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;} return <><path d={d + ` L${100 + 1720 * k} 1000 L100 1000Z`} fill="url(#gs)" /><path d={d} fill="none" stroke={C.g} strokeWidth={5} style={{filter: `drop-shadow(0 0 12px ${C.g})`}} /></>;})()}
				</svg>
				<Head t={t} at={it.s + 0.1} top={100} size={64} text={<>WALL STREET KHULA → <span style={{color: C.g}}>STOCKS PHAT PADE</span></>} out={L(1)} />
				{t > L(1) && <Head t={t} at={L(1)} top={100} size={52} text={<>HAR BANK • HAR GOVERNMENT • <span style={{color: C.cy}}>DOBARA LOCK</span></>} out={L(3)} />}
				{t > L(1) && Array.from({length: 24}).map((_, i) => {const at = L(1) + 0.4 + i * 0.12; const sw = P(t, L(2), 1.2); return <div key={i} style={{position: 'absolute', left: 200 + (i % 12) * 130, top: 330 + Math.floor(i / 12) * 160, opacity: pop(t, at) * (1 - P(t, L(3) - 0.3, 0.3))}}><Lock size={60} open={sw > rnd(i) ? 0 : 1} color={sw > rnd(i) ? C.cy : 'rgba(234,236,239,.5)'} glow={sw > rnd(i)} /></div>;})}
				{t > L(3) && <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', opacity: pop(t, L(3))}}>
					<div style={{fontFamily: SG, fontWeight: 700, fontSize: 44, color: C.w}}>NAYE LOCKS BANANE WALI COMPANIES</div>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 120, color: C.g, marginTop: 20, textShadow: `0 0 50px ${C.g}66`, opacity: pop(t, L(4))}}>BEINTEHAA PAISA</div>
				</div>}
			</AbsoluteFill>}
			{three > 0 && <AbsoluteFill style={{opacity: three}}>
				{t < L(7) && <Head t={t} at={L(5)} top={330} size={80} text={<>HUM <span style={{color: C.au}}>INDIANS</span> KE LIYE KYA MAUKA?</>} sub={t > L(6) ? 'TEEN BAATEIN • DHYAAN SE SUNNA' : undefined} />}
				{t >= L(7) - 0.3 && cards.slice(0, 2).map((c, i) => <Card key={i} t={t} {...c} x={160 + i * 580} active={active === i} />)}
				{t > L(7) && t < L(10) && <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', opacity: pop(t, L(7) + 0.4)}}><span style={{fontFamily: MONO, fontSize: 22, color: C.s, letterSpacing: 3, padding: '8px 18px', border: '1px solid rgba(255,255,255,.18)', borderRadius: 8}}>APNI KHUD KI RESEARCH ZAROOR KARNA — YE KOI STOCK TIP NAHI HAI</span></div>}
				{t > w(9, 'majboori') - 0.2 && t < L(10) && <div style={{position: 'absolute', left: 160, top: 760, opacity: pop(t, w(9, 'majboori') - 0.2)}}><Chip color={C.g}>OPTIONAL NAHI → MAJBOORI</Chip></div>}
				{t > L(11) && <div style={{position: 'absolute', left: 1330, top: 360, width: 460, opacity: pop(t, L(11))}}><div style={{fontFamily: MONT, fontWeight: 900, fontSize: 130, color: C.cy, lineHeight: 1}}>Y2K</div><div style={{fontFamily: SG, fontWeight: 700, fontSize: 34, color: C.w, marginTop: 10}}>jaisa naya mauka</div></div>}
			</AbsoluteFill>}
			{y2k > 0 && <AbsoluteFill style={{opacity: y2k}}>
				{/* CRT */}
				{t < w(17, 'tcs') - 0.3 && <div style={{position: 'absolute', left: 560, top: 140, width: 800, height: 600, borderRadius: 40, background: '#1a1a14', border: '14px solid #2b2a24', boxShadow: 'inset 0 0 80px rgba(0,0,0,.9), 0 40px 100px rgba(0,0,0,.7)', overflow: 'hidden', opacity: 1 - P(t, w(17, 'tcs') - 0.6, 0.3)}}>
					<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(60,255,120,.15), transparent 70%)'}} />
					<div style={{position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,.35) 0 2px, transparent 2px 4px)'}} />
					<div style={{position: 'absolute', left: 50, top: 50, fontFamily: MONO, fontSize: 28, color: '#5CFF8A', textShadow: '0 0 10px #5CFF8A', lineHeight: 1.6}}>
						<div>C:\&gt; DATE.EXE</div><div>YEAR = "{yr.slice(2)}"</div>
						{t > L(15) && <div style={{color: '#FF5C5C', textShadow: '0 0 10px #FF5C5C'}}>! BANKS / FLIGHTS: CRASH RISK</div>}
						{t > L(16) && Array.from({length: 4}).map((_, i) => <div key={i} style={{opacity: pop(t, L(16) + i * 0.4)}}>FIX LINE {(Math.floor(t * 40000) + i * 17) % 999999} ... OK</div>)}
					</div>
					<div style={{position: 'absolute', right: 50, bottom: 40, fontFamily: MONT, fontWeight: 900, fontSize: 140, color: yr === '2000' ? '#FF5C5C' : '#5CFF8A', textShadow: '0 0 30px currentColor'}}>{yr === '2000' ? '00' : yr.slice(2)}</div>
				</div>}
				{t > L(13) && t < L(15) && <Head t={t} at={L(13)} top={790} size={40} text="1999: SAAL SIRF 2 DIGITS MEIN SAVE HOTA THA" />}
				{t > w(17, 'tcs') - 0.4 && t < L(18) + 0.3 && <AbsoluteFill style={{opacity: vis(t, w(17, 'tcs') - 0.4, L(18) + 0.3)}}>
					{['TCS', 'INFOSYS', 'WIPRO'].map((s, i) => {const at = w(17, s.toLowerCase()) - 0.1; const k = eo(P(t, at, 0.9)); const h = 520 * k; return <div key={s} style={{position: 'absolute', left: 520 + i * 320, bottom: 180, width: 220}}>
						<div style={{height: h, background: `linear-gradient(0deg, rgba(22,199,132,.25), ${C.g})`, borderRadius: '10px 10px 0 0', boxShadow: `0 0 50px rgba(22,199,132,.45)`}} />
						<div style={{position: 'absolute', bottom: -64, left: 0, right: 0, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 40, color: C.w}}>{s}</div>
					</div>;})}
					{t > w(17, 'billion') - 0.2 && <Head t={t} at={w(17, 'billion') - 0.2} top={110} size={84} color={C.g} text="BILLION-DOLLAR GIANTS" />}
				</AbsoluteFill>}
				{t > L(18) && <AbsoluteFill style={{opacity: pop(t, L(18)), alignItems: 'center', justifyContent: 'center'}}>
					<div style={{textAlign: 'center'}}><div style={{fontFamily: MONO, fontSize: 30, letterSpacing: 8, color: C.s}}>AAJ</div>
						<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 96, color: C.cy, marginTop: 10}}>POST-QUANTUM MIGRATION</div>
						<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 80, color: C.w, marginTop: 10}}>= INDIA KA <span style={{color: C.au}}>MINI-Y2K</span></div></div>
				</AbsoluteFill>}
			</AbsoluteFill>}
			{fnd > 0 && <AbsoluteFill style={{opacity: fnd}}>
				{cards.map((c, i) => <Card key={i} t={t} {...c} at={i < 2 ? L(19) - 0.6 : c.at} x={160 + i * 580} active={i === 2} />)}
				{t > L(21) && t < L(25) && <div style={{position: 'absolute', left: 160, right: 160, top: 760, display: 'flex', justifyContent: 'center', gap: 30, opacity: vis(t, L(21), L(25))}}>
					<Chip color={C.cy}>CERT-In: HAR PURANA TAALA → LIST</Chip><Chip color={C.cy} style={{opacity: pop(t, L(22))}}>NAYE LOCKS → PLAN READY</Chip>
					{t > L(23) && <Chip color={C.r} style={{opacity: pop(t, L(23))}}>KUCH BADE BANKS • KAMZOR</Chip>}
				</div>}
				{t > L(25) - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', justifyContent: 'center', gap: 26, alignItems: 'center', opacity: pop(t, L(25) - 0.2)}}>
					{['DHOONDHO', 'MAP KARO', 'REPLACE KARO'].map((s, i) => <React.Fragment key={s}>{i > 0 && <span style={{fontFamily: MONT, fontSize: 40, color: C.au}}>→</span>}<Chip color={C.au} style={{opacity: pop(t, w(25, s.split(' ')[0].toLowerCase().replace('dhoondho', 'dhoondhna').slice(0, 5)) - 0.1)}}>{s}</Chip></React.Fragment>)}
				</div>}
				{t > L(26) && <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', opacity: pop(t, L(26))}}><span style={{fontFamily: SG, fontWeight: 700, fontSize: 34, color: C.w}}>USA: startups raising <span style={{color: C.g}}>millions of dollars</span> for exactly this</span></div>}
			</AbsoluteFill>}
			{sect > 0 && <AbsoluteFill style={{opacity: sect, alignItems: 'center', justifyContent: 'center'}}>
				<div style={{textAlign: 'center'}}>
					<div style={{fontFamily: MONO, fontSize: 28, letterSpacing: 8, color: C.s}}>MARKET KA AGLA SABSE BADA SECTOR?</div>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 150, color: C.au, marginTop: 10, textShadow: '0 0 60px rgba(255,184,0,.4)'}}>CRYPTOGRAPHY</div>
					{t > L(28) && <div style={{fontFamily: SG, fontWeight: 700, fontSize: 42, color: C.w, marginTop: 20, opacity: pop(t, L(28))}}>AI jitna tez → utne hi <span style={{color: C.cy}}>mazboot naye taale</span></div>}
				</div>
			</AbsoluteFill>}
			{fin > 0 && <AbsoluteFill style={{opacity: fin}}>
				<AbsoluteFill style={{background: 'radial-gradient(ellipse 38% 55% at 50% 0%, rgba(234,236,239,.22), transparent 70%)'}} />
				<div style={{position: 'absolute', inset: 0, perspective: 1200}}><div style={{position: 'absolute', left: -400, right: -400, top: 600, height: 900, transform: 'rotateX(70deg)', backgroundImage: 'linear-gradient(rgba(234,236,239,.18) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(234,236,239,.18) 1.5px, transparent 1.5px)', backgroundSize: '90px 90px'}} /></div>
				{/* ladder */}
				<svg width={1920} height={1080} style={{position: 'absolute'}}>{Array.from({length: 9}).map((_, i) => {const k = eo(P(t, w(31, 'seedhi') - 1.4 + i * 0.12, 0.4)); const y = 900 - i * 52; const s = 1 - i * 0.06; return <line key={i} x1={960 - 120 * s} x2={960 - 120 * s + 240 * s * k} y1={y} y2={y} stroke={C.au} strokeWidth={6} opacity={k} style={{filter: `drop-shadow(0 0 8px ${C.au})`}} />;})}
					<line x1={840} y1={930} x2={895} y2={450} stroke={C.au} strokeWidth={6} opacity={eo(P(t, w(31, 'seedhi') - 1.6, 0.5))} /><line x1={1080} y1={930} x2={1025} y2={450} stroke={C.au} strokeWidth={6} opacity={eo(P(t, w(31, 'seedhi') - 1.6, 0.5))} /></svg>
				<div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}>
					<GlitchText t={t} at={L(29)} d={0.6} style={{fontFamily: MONT, fontWeight: 900, fontSize: 120, color: C.r, letterSpacing: 10, opacity: 1 - 0.6 * P(t, L(31), 1)}}>CHAOS</GlitchText>
					{t > L(30) && <div style={{fontFamily: SG, fontWeight: 600, fontSize: 36, color: C.s, opacity: pop(t, L(30)) * (1 - P(t, L(31), 0.5))}}>aam log usse darte hain…</div>}
				</div>
				{t > w(31, 'seedhi') - 0.6 && <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', opacity: eo(P(t, w(31, 'seedhi') - 0.6, 2))}}>
					<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 70, color: C.w, letterSpacing: 2}}>→ THE LADDER TO THE <span style={{color: C.au}}>NEXT EMPIRE</span></div>
				</div>}
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 80, textAlign: 'center', fontFamily: MONO, fontSize: 22, letterSpacing: 6, color: C.s, opacity: P(t, it.e + 0.3, 1)}}>SMART INVESTORS & FOUNDERS • SUBSCRIBE FOR MORE</div>
				<AbsoluteFill style={{background: '#000', opacity: P(t, it.e + 1.6, 0.9)}} />
			</AbsoluteFill>}
			<Vignette k={0.6} />
			<Grain f={f} />
		</AbsoluteFill>
	);
};
