import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {C, MONT, SG, MONO, SZ} from '../theme';
import {L, wt, sp, P, cl, eo, lerp, shot, count, rnd} from '../time';
import {Shot, Source, Kicker, Chip, VFX, Shield, Sweep, XLogo, Bank, impactK} from '../ui';
import india from '../data/india.json';

const Card: React.FC<{t: number; a: number; style?: React.CSSProperties; children: React.ReactNode; tilt?: number}> = ({t, a, style, children, tilt = 1}) => {
	const vfx = React.useContext(VFX);
	const p = sp(t, a, {damping: 16, stiffness: 140});
	const ry = (vfx ? -14 : -7) * tilt + Math.sin(t * 0.8) * 2 * tilt, rx = (vfx ? 10 : 5) * tilt;
	return (
		<div style={{position: 'absolute', ...style, transform: `perspective(1400px) rotateX(${rx * p + (1 - p) * 30}deg) rotateY(${ry}deg) translateY(${(1 - p) * 120}px) scale(${0.9 + 0.1 * p})`, opacity: cl(p * 2), borderRadius: 26, overflow: 'hidden',
			boxShadow: '0 50px 120px rgba(0,0,0,.8), 0 0 0 2px rgba(234,234,234,.14)'}}>{children}</div>
	);
};
const Stamp: React.FC<{t: number; at: number; text: string; col?: string; style?: React.CSSProperties; size?: number; rot?: number}> = ({t, at, text, col = C.r, style, size = 84, rot = -8}) => {
	if (t < at) return null;
	const p = P(t, at, 0.16);
	return <div style={{position: 'absolute', ...style, padding: '10px 28px', border: `8px solid ${col}`, borderRadius: 14, fontFamily: MONT, fontWeight: 900, fontSize: size, color: col, letterSpacing: 2, background: 'rgba(10,10,12,.55)', transform: `rotate(${rot}deg) scale(${lerp(2.4, 1, eo(p))})`, opacity: cl(p * 3), boxShadow: `0 0 40px ${col}66`, whiteSpace: 'nowrap'}}>{text}</div>;
};

export const Doc: React.FC<{t: number}> = ({t}) => {
	const vfx = React.useContext(VFX);
	const S = shot('doc');
	return (
		<Shot t={t} a={S.a} b={S.b}>
			{() => (
				<AbsoluteFill>
					<Kicker text="2 DEC 2026 · WASHINGTON" color={C.c} style={{position: 'absolute', left: SZ.l, top: 226, opacity: cl(sp(t, S.a + 0.1) * 2)}} />
					<Card t={t} a={S.a + 0.05} style={{left: SZ.l + 5, top: 300, width: 860, height: 645, background: '#0d0d10'}}>
						{!vfx ? (
							<Sequence from={Math.round(S.a * 30)} durationInFrames={Math.round((S.b - S.a + 0.4) * 30)} layout="none">
								<OffthreadVideo src={staticFile('clips/wh_doc.mp4')} muted style={{width: 860, height: 645, objectFit: 'cover', filter: 'contrast(1.08)'}} />
							</Sequence>
						) : (
							<div style={{padding: '46px 52px', height: '100%', background: 'linear-gradient(170deg,#141418,#0b0b0e)', fontFamily: 'serif', color: '#e9e9ea'}}>
								<div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 5, color: C.s}}>OFFICIAL STATEMENT · US GOVERNMENT + NSA</div>
								<div style={{fontSize: 54, fontWeight: 700, marginTop: 34}}>FOR IMMEDIATE RELEASE</div>
								<div style={{fontSize: 48, marginTop: 10, display: 'inline-block', borderBottom: `5px solid ${C.r}`, paddingBottom: 4}}>December 2, 2026</div>
								<div style={{fontSize: 34, fontWeight: 700, marginTop: 40}}>Cryptographic Capabilities of Frontier AI Models</div>
								{[0.95, 0.9, 0.98, 0.7, 0.92, 0.6].map((w, i) => <div key={i} style={{height: 16, width: `${w * 100}%`, background: i === 3 ? `${C.r}aa` : 'rgba(234,234,234,.18)', borderRadius: 4, marginTop: 20, transform: `scaleX(${eo(P(t, S.a + 0.4 + i * 0.12, 0.4))})`, transformOrigin: '0 50%'}} />)}
								<div style={{position: 'absolute', left: 0, right: 0, height: 120, top: lerp(-120, 700, P(t, S.a + 0.3, 2.2) % 1), background: `linear-gradient(180deg, transparent, ${C.c}22, transparent)`}} />
							</div>
						)}
					</Card>
					<Stamp t={t} at={wt(6, '2026')} text="2 DEC 2026" style={{left: 380, top: 820}} />
					{t > wt(6, 'us') - 0.05 && <Chip text="US GOVERNMENT" color={C.w} p={sp(t, wt(6, 'us') - 0.05)} style={{left: SZ.l + 10, top: 1040}} />}
					{t > wt(6, 'nsa') - 0.05 && <Chip text="+ NSA" color={C.r} fill p={sp(t, wt(6, 'nsa') - 0.05)} style={{left: 520, top: 1040}} />}
					{t > wt(6, 'document') - 0.05 && <Chip text="DOCUMENT RELEASED" color={C.c} p={sp(t, wt(6, 'document') - 0.05)} size={30} style={{left: SZ.l + 10, top: 1150}} />}
					<Source t={t} a={S.a} b={S.b} text="THE WHITE HOUSE / NSA · 2 DEC 2026" />
				</AbsoluteFill>
			)}
		</Shot>
	);
};

export const Chart: React.FC<{t: number}> = ({t}) => {
	const vfx = React.useContext(VFX);
	const S = shot('chart');
	const base = 1000;
	return (
		<Shot t={t} a={S.a} b={S.b}>
			{() => {
				const days = Math.round(count(t, wt(7, '24'), 0.8, 24, 1));
				const gU = sp(t, wt(7, '24%') - 0.05, {damping: 15, stiffness: 120});
				const gD = sp(t, wt(7, 'nasdaq'), {damping: 15, stiffness: 150});
				const pct = count(t, wt(7, '24%'), 0.7, 24);
				return (
					<AbsoluteFill>
						<div style={{position: 'absolute', left: SZ.l, top: 230}}>
							<Kicker text="AFTER THE DOCUMENT" color={C.s} />
							<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 96, color: C.w, lineHeight: 1, marginTop: 10}}><span style={{color: C.c}}>{t < wt(7, '24') ? 'DAY 1' : `${days} DIN`}</span></div>
						</div>
						{/* 15 shields */}
						<div style={{position: 'absolute', left: SZ.l, top: 405, display: 'flex', gap: 10}}>
							{Array.from({length: 15}).map((_, i) => <div key={i} style={{opacity: cl(sp(t, wt(7, '15') + i * 0.03) * 2), transform: `scale(${sp(t, wt(7, '15') + i * 0.03)})`}}><Shield size={46} color={C.g} /></div>)}
						</div>
						<div style={{position: 'absolute', left: SZ.l, top: base, width: SZ.r - SZ.l, height: 4, background: 'rgba(234,234,234,.5)'}} />
						{/* cyber bar */}
						<div style={{position: 'absolute', left: 140, top: base - 440 * gU, width: 300, height: 440 * gU, borderRadius: '14px 14px 0 0', background: `linear-gradient(0deg, ${C.g}55, ${C.g})`, boxShadow: `0 0 50px ${C.g}88`}}>
							{vfx && <div style={{position: 'absolute', left: 0, right: 0, top: -22, height: 22, background: `${C.g}cc`, transform: 'skewX(-40deg)', transformOrigin: '0 100%'}} />}
						</div>
						<div style={{position: 'absolute', left: 120, width: 340, textAlign: 'center', top: base - 440 * gU - 110, fontFamily: MONT, fontWeight: 900, fontSize: 92, color: C.g, opacity: cl(gU * 3), textShadow: `0 0 26px ${C.g}`}}>+{pct.toFixed(0)}%</div>
						<div style={{position: 'absolute', left: 110, width: 360, textAlign: 'center', top: base + 22, fontFamily: SG, fontWeight: 700, fontSize: 32, color: C.w, lineHeight: 1.15}}>15 CYBER<br />STOCKS ↑</div>
						{/* nasdaq */}
						<div style={{position: 'absolute', left: 560, top: base + 4, width: 260, height: 120 * gD, background: `linear-gradient(180deg, ${C.r}, ${C.r}55)`, boxShadow: `0 0 30px ${C.r}66`, borderRadius: '0 0 12px 12px'}} />
						<div style={{position: 'absolute', left: 540, width: 300, textAlign: 'center', top: base - 120, fontFamily: MONT, fontWeight: 900, fontSize: 60, color: C.r, opacity: cl(gD * 3)}}>NASDAQ ↓</div>
						<div style={{position: 'absolute', left: SZ.l, top: base + 160, fontFamily: SG, fontWeight: 700, fontSize: 30, color: C.s, opacity: cl(gD * 2)}}>{`24 DAYS · 15 CYBER STOCKS vs NASDAQ`}</div>
						{vfx && <Sweep t={t} at={wt(7, '24%') + 0.7} col="rgba(22,199,132,.25)" />}
						<Source t={t} a={S.a} b={S.b} text="MARKET DATA · 24 TRADING DAYS AFTER 2 DEC 2026" />
					</AbsoluteFill>
				);
			}}
		</Shot>
	);
};

const TWEET = 'Very important to upgrade your cryptography. ';
const TW2 = 'Older protocols are no longer secure.';
export const XCard: React.FC<{t: number}> = ({t}) => {
	const vfx = React.useContext(VFX);
	const S = shot('xcard');
	return (
		<Shot t={t} a={S.a} b={S.b}>
			{() => {
				const n = Math.floor(P(t, S.a + 0.35, 1.3) * (TWEET.length + TW2.length));
				const t1 = TWEET.slice(0, n), t2 = TW2.slice(0, Math.max(0, n - TWEET.length));
				const ul = eo(P(t, wt(8, 'purane'), 0.6));
				return (
					<AbsoluteFill>
						{!vfx && <Card t={t} a={S.a + 0.02} tilt={1.1} style={{left: SZ.l + 5, top: 300, width: 860, height: 390, background: '#000'}}>
							<Sequence from={Math.round(S.a * 30)} durationInFrames={Math.round((S.b - S.a + 0.4) * 30)} layout="none"><OffthreadVideo src={staticFile('clips/x_post.mp4')} muted style={{width: 860, height: 390, objectFit: 'cover', objectPosition: '0 0'}} /></Sequence>
						</Card>}
						{!vfx && <div style={{position: 'absolute', left: SZ.l + 10, top: 760, width: 850, opacity: cl(sp(t, S.a + 0.4) * 2), transform: `translateY(${(1 - sp(t, S.a + 0.4)) * 40}px)`}}>
							<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 120, lineHeight: 0.7, color: C.r}}>“</div>
							<div style={{fontFamily: SG, fontWeight: 700, fontSize: 64, lineHeight: 1.15, color: C.w}}>Older protocols are <span style={{position: 'relative'}}>no longer secure.<span style={{position: 'absolute', left: 0, bottom: -6, height: 8, width: `${ul * 100}%`, background: C.r, boxShadow: `0 0 14px ${C.r}`}} /></span></div>
							<div style={{fontFamily: SG, fontWeight: 500, fontSize: 30, color: C.s, marginTop: 18}}>— Elon Musk, on X</div>
						</div>}
						{vfx && <Card t={t} a={S.a + 0.02} tilt={1.1} style={{left: SZ.l + 5, top: 330, width: 860, background: '#000', padding: '40px 44px 48px'}}>
							<div style={{display: 'flex', alignItems: 'center', gap: 20}}>
								<div style={{width: 92, height: 92, borderRadius: '50%', background: '#16181c', border: '2px solid #2f3336', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><XLogo size={44} /></div>
								<div>
									<div style={{fontFamily: SG, fontWeight: 700, fontSize: 40, color: '#e7e9ea', display: 'flex', alignItems: 'center', gap: 10}}>Elon Musk <span style={{display: 'inline-flex', width: 34, height: 34, borderRadius: '50%', background: '#1d9bf0', color: '#fff', fontSize: 22, alignItems: 'center', justifyContent: 'center'}}>✓</span></div>
									<div style={{fontFamily: SG, fontSize: 30, color: '#71767b'}}>@elonmusk</div>
								</div>
								<div style={{marginLeft: 'auto'}}><XLogo size={40} /></div>
							</div>
							<div style={{fontFamily: SG, fontWeight: 500, fontSize: 50, lineHeight: 1.3, color: '#e7e9ea', marginTop: 30, minHeight: 260}}>
								{t1}<span style={{position: 'relative', color: ul > 0 ? '#fff' : '#e7e9ea'}}>{t2}<span style={{position: 'absolute', left: 0, bottom: -4, height: 7, width: `${ul * 100}%`, background: C.r, boxShadow: `0 0 14px ${C.r}`}} /></span>
								<span style={{opacity: Math.sin(t * 12) > 0 && n < TWEET.length + TW2.length ? 1 : 0, color: C.c}}>|</span>
							</div>
							<div style={{fontFamily: SG, fontSize: 28, color: '#71767b', marginTop: 10}}>Dec 2026 · X</div>
						</Card>}
						{t > wt(8, 'safe') - 0.05 && <Chip text="PURANE LOCKS = UNSAFE" color={C.r} fill p={sp(t, wt(8, 'safe') - 0.05, {damping: 11, stiffness: 240})} size={44} style={{left: SZ.l + 20, top: vfx ? 1060 : 1120, transform: `rotate(-3deg) scale(${sp(t, wt(8, 'safe') - 0.05, {damping: 11, stiffness: 240})})`}} />}
						<Source t={t} a={S.a} b={S.b} text={vfx ? "X · @ELONMUSK (POST RECREATED)" : "X · @ELONMUSK · 3 DEC 2026"} />
					</AbsoluteFill>
				);
			}}
		</Shot>
	);
};

export const Radar: React.FC<{t: number}> = ({t}) => {
	const vfx = React.useContext(VFX);
	const S = shot('radar');
	const cx = SZ.cx, cy = 870, R = 330;
	const pins = (Object.entries(india.pins) as [string, number[]][]).filter(([k]) => k !== 'Chennai');
	const mx = (x: number) => (x / india.w) * 2 * R * 0.78 + R * 0.22, my = (y: number) => (y / india.h) * 2 * R * 0.8 + R * 0.1;
	return (
		<Shot t={t} a={S.a} b={S.b}>
			{() => {
				const ang = ((t - S.a) * 200) % 360;
				const al = sp(t, wt(9, 'alert') - 0.05, {damping: 11, stiffness: 220});
				return (
					<AbsoluteFill>
						{!vfx ? (
							<Card t={t} a={S.a + 0.02} tilt={0.5} style={{left: SZ.l + 5, top: 236, width: 860, height: 232, background: '#18181a'}}>
								<Sequence from={Math.round(S.a * 30)} durationInFrames={Math.round((S.b - S.a + 0.4) * 30)} layout="none">
									<OffthreadVideo src={staticFile('clips/et_certin.mp4')} muted style={{width: 860, height: 232, objectFit: 'cover'}} />
								</Sequence>
							</Card>
						) : (
							<Card t={t} a={S.a + 0.02} tilt={0.5} style={{left: SZ.l + 5, top: 236, width: 860, height: 232, background: 'linear-gradient(170deg,#1b1b1e,#101012)', padding: '30px 36px'}}>
								<div style={{fontFamily: MONO, fontWeight: 800, fontSize: 46, lineHeight: 1.12, color: '#f2f2f2'}}>CENTRE ALERTS INDIA'S BANKS & FINANCIAL SECTOR</div>
								<div style={{fontFamily: MONO, fontSize: 26, color: C.s, marginTop: 16}}>Dec 2026 · New Delhi</div>
							</Card>
						)}
						{/* radar */}
						<div style={{position: 'absolute', left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: '50%', overflow: 'hidden', opacity: cl(sp(t, S.a + 0.15) * 2), transform: `scale(${0.8 + 0.2 * sp(t, S.a + 0.15)})`,
							background: `radial-gradient(circle, ${C.r}14, transparent 70%)`, border: `2px solid ${C.r}66`}}>
							{[0.25, 0.5, 0.75].map((k) => <div key={k} style={{position: 'absolute', left: R - R * k, top: R - R * k, width: 2 * R * k, height: 2 * R * k, borderRadius: '50%', border: '1px solid rgba(234,234,234,.18)'}} />)}
							<div style={{position: 'absolute', left: R, top: 0, width: 1, height: 2 * R, background: 'rgba(234,234,234,.14)'}} />
							<div style={{position: 'absolute', top: R, left: 0, height: 1, width: 2 * R, background: 'rgba(234,234,234,.14)'}} />
							<div style={{position: 'absolute', inset: 0, background: `conic-gradient(from ${ang}deg, ${C.r}88, transparent 50deg, transparent)`, borderRadius: '50%'}} />
							<svg width={2 * R} height={2 * R} style={{position: 'absolute', left: 0, top: 0}}><path d={india.d} transform={`translate(${R * 0.22} ${R * 0.1}) scale(${(2 * R * 0.78) / india.w} ${(2 * R * 0.8) / india.h})`} fill="rgba(234,57,67,.10)" stroke="rgba(234,234,234,.75)" strokeWidth={2.2} vectorEffect="non-scaling-stroke" /></svg>
							{/* dot-matrix texture */}
							<div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(234,234,234,.22) 1.4px, transparent 1.6px)', backgroundSize: '22px 22px'}} />
							{pins.map(([k, [x, y]], i) => {
								const px = mx(x), py = my(y);
								const at = S.a + 0.4 + i * 0.22;
								const pp = sp(t, at);
								const ring = ((t - at) % 1.2) / 1.2;
								return (
									<div key={k} style={{position: 'absolute', left: px, top: py, opacity: cl(pp * 2)}}>
										{t > at && <div style={{position: 'absolute', left: -50, top: -50, width: 100, height: 100, borderRadius: '50%', border: `3px solid ${C.r}`, transform: `scale(${0.2 + ring})`, opacity: 1 - ring}} />}
										<div style={{position: 'absolute', left: -9, top: -9, width: 18, height: 18, borderRadius: '50%', background: C.r, boxShadow: `0 0 20px ${C.r}`}} />
										<div style={{position: 'absolute', left: 16, top: -14, fontFamily: MONO, fontWeight: 700, fontSize: 20, color: '#f2f2f2', whiteSpace: 'nowrap'}}>{k.toUpperCase()}</div>
									</div>
								);
							})}
						</div>
						<div style={{position: 'absolute', left: cx - 70, top: cy - R - 50, fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 10, color: C.s}}>INDIA</div>
						{t > wt(9, 'alert') - 0.05 && <Chip text="⚠ CERT-In ALERT" color={C.r} fill p={al} size={50} style={{left: SZ.l + 40, top: 1060}} />}
						{t > wt(9, 'banks') - 0.05 && <div style={{position: 'absolute', left: SZ.l + 40, top: 1150, display: 'flex', gap: 16, alignItems: 'center', opacity: cl(sp(t, wt(9, 'banks')) * 2), fontFamily: SG, fontWeight: 700, fontSize: 32, color: C.w}}><Bank size={46} /> BANKS & COMPANIES</div>}
						<Source t={t} a={S.a} b={S.b} text={vfx ? 'CERT-In / NEWS REPORTS · DEC 2026' : 'ECONOMIC TIMES CFO · 7 DEC 2026'} />
					</AbsoluteFill>
				);
			}}
		</Shot>
	);
};
