import React from 'react';
import {AbsoluteFill, OffthreadVideo, Audio, Sequence, staticFile, useCurrentFrame, Img, interpolate} from 'remotion';
import {C, MONO, MONT, Grain} from './ui';
import {P, cl, eo, rnd} from './time';
import CLIPS from './data/clips.json';
import CAP from './data/clip_captions.json';
const FPS = 30, INTRO = 1.6, OUTRO = 3.0;
type Fact = {at: number; title: string; sub: string; logo?: string; color?: string};
type Cfg = {clips: string[]; hook: [string, string]; kicker: string; facts: Fact[]; focus?: Record<string, number>; ticker: string};
export const NEWS: Record<number, Cfg> = {
	1: {clips: ['clip_01', 'clip_02'], hook: ['DUNIYA PAR', 'CYBER HAMLA'], kicker: 'BREAKING • GLOBAL CYBER ALERT', ticker: 'AUSTRALIA: GOVT WEBSITES OFFLINE  •  CANADA: ATM PAR LINES  •  BILL GATES: "NEVER SEEN IN HISTORY"',
		facts: [{at: 0.2, title: 'BILL GATES', sub: 'Microsoft co-founder', color: C.cy}, {at: 6.6, title: 'AUSTRALIA', sub: 'Sarkari websites offline'}, {at: 14.7, title: 'CANADA', sub: 'ATM ke bahar lambi line'}], focus: {clip_01: 0.42, clip_02: 0.5}},
	2: {clips: ['clip_05'], hook: ['INDIA KE BANKS', 'PAR HAMLA'], kicker: 'BREAKING • INDIA', ticker: 'BANK OF MAHARASHTRA: CYBER HEIST (PUNE)  •  BANK OF INDIA: UNAUTHORIZED ACCESS ATTEMPTS (UGANDA APP)  •  "GOLDEN AGE OF CYBER CRIME"',
		facts: [{at: 0.4, title: 'BANK OF MAHARASHTRA', sub: 'Pune • cyber heist report'}, {at: 10.9, title: '', sub: 'Uganda mobile app • unauthorized access attempts', logo: 'fx/boi.png'}, {at: 17.0, title: 'DR. PAVAN DUGGAL', sub: 'Cyber law expert', color: C.cy}], focus: {clip_05: 0.5}},
	3: {clips: ['clip_03', 'clip_04'], hook: ['NSA KI WARNING,', 'CYBER STOCKS UPAR'], kicker: 'MARKETS • WASHINGTON • BRUSSELS', ticker: 'CYBER NAMES SURGING  •  CORE AI NAMES PLUNGING  •  NSA: MOVE TO POST-QUANTUM CRYPTOGRAPHY  •  EU: "VERY URGENT PRIORITY"',
		facts: [{at: 0.3, title: 'WALL STREET', sub: 'Cyber stocks surge', color: C.g}, {at: 4.6, title: 'NSA', sub: 'Post-quantum crypto par shift karo'}, {at: 11.9, title: 'EUROPEAN COMMISSION', sub: 'Henna Virkkunen, EVP', color: C.cy}], focus: {clip_03: 0.45, clip_04: 0.5}},
	4: {clips: ['clip_06'], hook: ['LADAKH KE PAAS', 'CHINESE HACKERS'], kicker: 'BREAKING • INDIA – CHINA', ticker: 'TWO ATTEMPTS BY CHINESE HACKERS  •  TARGET: ELECTRICITY DISTRIBUTION CENTRES NEAR LADAKH  •  NEW DELHI – BEIJING TENSIONS',
		facts: [{at: 0.4, title: 'NEW DELHI vs BEIJING', sub: 'Tension phir se'}, {at: 5.2, title: '2 ATTEMPTS', sub: 'Electricity centres target par'}], focus: {clip_06: 0.5}},
	5: {clips: ['clip_07'], hook: ['ENCRYPTION', 'OBSOLETE HOGA?'], kicker: 'TECH LEADERS KI WARNING', ticker: 'DARIO AMODEI  •  ELON MUSK  •  JENSEN HUANG  •  "PREVIOUS ENCRYPTION TECHNOLOGY IS OBSOLETE"',
		facts: [{at: 0.3, title: 'DARIO AMODEI', sub: 'CEO, Anthropic', color: C.cy}, {at: 7.8, title: 'ELON MUSK', sub: 'CEO, Tesla & SpaceX', color: C.cy}, {at: 14.4, title: 'JENSEN HUANG', sub: 'CEO, NVIDIA', color: C.cy}], focus: {clip_07: 0.42}},
};
const dur = (id: string) => (CLIPS as any[]).find((c) => c.file === id).dur as number;
export const newsLen = (n: number) => INTRO + NEWS[n].clips.reduce((a, c) => a + dur(c), 0) + OUTRO;
const HOT = /(\d|cyber|attack|hack|heist|bank|quantum|nsa|urgent|obsolete|chinese|ladakh|offline|crime|vulnerable|surging|plunging|cash|break)/i;
const PX = 1000, PY = 600, PH = 760;
const Panel: React.FC<{id: string; lt: number; d: number; t: number; focus: number}> = ({id, lt, d, t, focus}) => {
	const kin = eo(P(lt, 0, 0.45)), kout = P(lt, d - 0.25, 0.25);
	const s = PH / 840, vw = 1920 * s, x = -(vw - PX) * focus;
	const rot = (1 - kin) * 28, sc = 0.82 + 0.18 * kin, shake = kout * 60;
	const lab = (CLIPS as any[]).find((c) => c.file === id).label as string;
	const lk = eo(P(lt, 0.35, 0.4));
	return (
		<div style={{position: 'absolute', left: 40, top: PY, width: PX, height: PH, perspective: 1600}}>
			<div style={{position: 'absolute', inset: 0, transform: `rotateX(${rot}deg) scale(${sc}) translateX(${shake * (rnd(Math.floor(t * 30)) - 0.5)}px)`, opacity: Math.min(1, kin * 1.5) * (1 - kout * 0.6), filter: `blur(${(1 - kin) * 10 + kout * 8}px)`}}>
				{/* rotating glow border */}
				<div style={{position: 'absolute', inset: -5, borderRadius: 30, background: `conic-gradient(from ${t * 120}deg, ${C.r}, transparent 25%, ${C.cy} 50%, transparent 75%, ${C.r})`, filter: 'blur(2px)'}} />
				<div style={{position: 'absolute', inset: -5, borderRadius: 30, background: `conic-gradient(from ${t * 120}deg, ${C.r}, transparent 25%, ${C.cy} 50%, transparent 75%, ${C.r})`, filter: 'blur(28px)', opacity: 0.55}} />
				<div style={{position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden', background: '#000'}}>
					<div style={{position: 'absolute', left: x, top: -120 * s, width: vw, height: 1080 * s, transform: `scale(${1 + lt * 0.006})`, transformOrigin: '50% 50%'}}>
						<OffthreadVideo src={staticFile(`clips/${id}.mp4`)} style={{width: '100%', height: '100%'}} />
					</div>
					<div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0 2px, transparent 2px 4px)'}} />
					<div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 140px rgba(0,0,0,.6)'}} />
					{kin < 1 && <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: (1 - kin) * 0.5}} />}
				</div>
				{/* corner brackets */}
				{[[0, 0, 1, 1], [1, 0, -1, 1], [0, 1, 1, -1], [1, 1, -1, -1]].map(([a, b, sx, sy], i) => (
					<div key={i} style={{position: 'absolute', left: a ? PX - 70 : 18, top: b ? PH - 70 : 18, width: 52, height: 52, borderLeft: sx > 0 ? `5px solid ${C.w}` : undefined, borderRight: sx < 0 ? `5px solid ${C.w}` : undefined, borderTop: sy > 0 ? `5px solid ${C.w}` : undefined, borderBottom: sy < 0 ? `5px solid ${C.w}` : undefined, opacity: 0.85}} />
				))}
				{/* REC + source */}
				<div style={{position: 'absolute', left: 36, top: 34, display: 'flex', gap: 12, alignItems: 'center', padding: '10px 18px', borderRadius: 12, background: 'rgba(0,0,0,.72)', fontFamily: MONO, fontWeight: 800, fontSize: 24, color: C.w, letterSpacing: 2, transform: `translateX(${(1 - lk) * -60}px)`, opacity: lk}}>
					<span style={{width: 14, height: 14, borderRadius: 7, background: C.r, boxShadow: `0 0 14px ${C.r}`, opacity: 0.5 + 0.5 * Math.sin(t * 7)}} />LIVE • {(lab.split(' • ').length > 2 ? 'INTERVIEWS' : lab.split(' • ')[0]).toUpperCase()}
				</div>
			</div>
		</div>
	);
};
const Caption: React.FC<{lt: number; id: string}> = ({lt, id}) => {
	const caps = ((CAP as any)[id] || []) as [number, number, string][];
	const c = caps.find(([a, b]) => lt >= a && lt < b);
	if (!c) return null;
	const words = c[2].split(' '), n = words.length, span = Math.max(0.4, (c[1] - c[0]) * 0.8);
	return (
		<div style={{position: 'absolute', left: 50, right: 50, top: 1415, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 16px'}}>
			{words.map((w, i) => {
				const k = eo(P(lt, c[0] + (i / n) * span, 0.18));
				const hot = HOT.test(w);
				return <span key={i} style={{fontFamily: MONT, fontWeight: 900, fontSize: 54, lineHeight: '66px', color: hot ? C.r : '#fff', textShadow: hot ? `0 0 24px ${C.r}, 0 4px 0 #000` : '0 4px 0 #000, 0 0 18px rgba(0,0,0,.9)', opacity: k, transform: `translateY(${(1 - k) * 30}px) scale(${0.8 + 0.2 * k})`, display: 'inline-block'}}>{w}</span>;
			})}
		</div>
	);
};
export const NewsShort: React.FC<{n: number}> = ({n}) => {
	const f = useCurrentFrame(), t = f / FPS, cfg = NEWS[n], total = newsLen(n);
	const starts: number[] = []; let acc = INTRO; cfg.clips.forEach((c) => {starts.push(acc); acc += dur(c);});
	const ci = starts.reduce((a, s, i) => (t >= s ? i : a), -1);
	const id = ci >= 0 ? cfg.clips[ci] : cfg.clips[0], lt = t - (ci >= 0 ? starts[ci] : INTRO), endC = acc;
	const out = P(t, endC, 0.5), clipT = t - INTRO;
	const h1 = eo(P(t, 0.15, 0.4)), h2 = eo(P(t, 0.5, 0.4)), bar = eo(P(t, 0, 0.35));
	const fact = [...cfg.facts].reverse().find((x) => clipT >= x.at);
	const fk = fact ? eo(P(clipT, fact.at, 0.4)) : 0;
	const musV = (fr: number) => {const s = fr / FPS; return s < INTRO ? 0.55 : s < endC ? 0.12 : 0.5;};
	return (
		<AbsoluteFill style={{background: '#030305', overflow: 'hidden'}}>
			{/* bg: pulse, perspective grid, particles */}
			<AbsoluteFill style={{background: `radial-gradient(ellipse 80% 45% at 50% 52%, rgba(255,42,60,${0.16 + 0.05 * Math.sin(t * 2.4)}), transparent 70%)`}} />
			<div style={{position: 'absolute', inset: 0, perspective: 700}}>
				<div style={{position: 'absolute', left: -800, right: -800, top: 1250, height: 1400, transform: 'rotateX(72deg)', backgroundImage: 'linear-gradient(rgba(0,240,255,.28) 2px, transparent 2px), linear-gradient(90deg, rgba(0,240,255,.28) 2px, transparent 2px)', backgroundSize: '90px 90px', backgroundPosition: `0 ${t * 60}px`, maskImage: 'linear-gradient(transparent, #000 40%)'}} />
			</div>
			{Array.from({length: 40}).map((_, i) => {const y = (rnd(i) * 1920 - t * (20 + rnd(i + 5) * 50)) % 1920; return <div key={i} style={{position: 'absolute', left: rnd(i + 9) * 1080, top: y < 0 ? y + 1920 : y, width: 3, height: 3, borderRadius: 2, background: i % 3 ? C.cy : C.r, opacity: 0.35 + 0.3 * rnd(i + 2), boxShadow: `0 0 8px ${i % 3 ? C.cy : C.r}`}} />;})}
			{/* progress */}
			<div style={{position: 'absolute', left: 0, top: 0, height: 8, width: `${(t / total) * 100}%`, background: `linear-gradient(90deg, ${C.r}, ${C.cy})`, boxShadow: `0 0 16px ${C.r}`}} />
			{/* kicker bar */}
			<div style={{position: 'absolute', left: 0, top: 150, height: 66, width: 1080 * bar, background: C.r, overflow: 'hidden', display: 'flex', alignItems: 'center', paddingLeft: 40, boxShadow: `0 0 40px ${C.r}`}}>
				<span style={{fontFamily: MONO, fontWeight: 800, fontSize: 32, letterSpacing: 4, color: '#fff', whiteSpace: 'nowrap'}}>● {cfg.kicker}</span>
			</div>
			{/* hook */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 255, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: Math.min(104, 1000 / (cfg.hook[0].length * 0.74)), lineHeight: '118px', whiteSpace: 'nowrap', color: '#fff', transform: `scale(${1.5 - 0.5 * h1})`, opacity: h1, filter: `blur(${(1 - h1) * 12}px)`, textShadow: '0 6px 0 #000'}}>{cfg.hook[0]}</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: Math.min(108, 1000 / (cfg.hook[1].length * 0.74)), lineHeight: '122px', whiteSpace: 'nowrap', color: C.r, opacity: h2, transform: `translateX(${(1 - h2) * 120 + (P(t, 0.5, 0.25) < 1 ? (rnd(f) - 0.5) * 30 : 0)}px)`, textShadow: `0 0 40px ${C.r}, 0 6px 0 #000`}}>{cfg.hook[1]}</div>
			{/* clip panel */}
			{ci >= 0 && t < endC && <Panel id={id} lt={lt} d={dur(id)} t={t} focus={cfg.focus?.[id] ?? 0.5} />}
			{ci >= 0 && t < endC && <Caption lt={lt} id={id} />}
			{/* fact card */}
			{fact && t < endC && (
				<div style={{position: 'absolute', left: 60, right: 60, top: 1645, height: 118, display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', borderRadius: 22, background: 'rgba(12,12,16,.9)', border: `3px solid ${fact.color || C.r}`, boxShadow: `0 0 34px ${fact.color || C.r}66`, transform: `translateY(${(1 - fk) * 60}px)`, opacity: fk}}>
					<div style={{width: 10, alignSelf: 'stretch', margin: '22px 0', borderRadius: 5, background: fact.color || C.r}} />
					{fact.logo && <Img src={staticFile(fact.logo)} style={{height: 76}} />}
					<div style={{display: 'flex', flexDirection: 'column'}}>
						{fact.title && <span style={{fontFamily: MONT, fontWeight: 900, fontSize: 42, color: '#fff'}}>{fact.title}</span>}
						<span style={{fontFamily: MONT, fontWeight: 700, fontSize: fact.title ? 32 : 36, color: '#B9BDC6'}}>{fact.sub}</span>
					</div>
				</div>
			)}
			{/* ticker */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 1790, height: 64, background: 'rgba(255,42,60,.14)', borderTop: `2px solid ${C.r}`, borderBottom: `2px solid ${C.r}`, overflow: 'hidden'}}>
				<div style={{position: 'absolute', top: 12, left: 1080 - t * 160, whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 800, fontSize: 32, color: '#fff', letterSpacing: 2}}>{(cfg.ticker + '   •   ').repeat(4)}</div>
			</div>
			{/* outro */}
			{t >= endC && (
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: `rgba(3,3,5,${0.85 * out})`}}>
					<div style={{transform: `scale(${0.7 + 0.3 * eo(out)})`, opacity: out, textAlign: 'center', marginTop: 260}}>
						<div style={{fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 6, color: C.cy}}>POORI KAHANI</div>
						<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 112, color: '#fff', lineHeight: '120px', marginTop: 16, textShadow: `0 0 40px ${C.cy}`}}>ENCRYPTION</div>
						<div style={{fontFamily: MONT, fontWeight: 900, fontSize: 112, color: C.r, lineHeight: '120px', textShadow: `0 0 40px ${C.r}`}}>APOCALYPSE</div>
						<div style={{display: 'inline-block', marginTop: 40, padding: '18px 40px', borderRadius: 20, background: C.r, fontFamily: MONT, fontWeight: 900, fontSize: 50, color: '#fff', boxShadow: `0 0 40px ${C.r}`, transform: `scale(${1 + 0.04 * Math.sin(t * 8)})`}}>11 MIN VIDEO • CHANNEL PAR</div>
					</div>
				</AbsoluteFill>
			)}
			<Grain f={f} o={0.035} />
			{/* audio */}
			<Audio src={staticFile('music/news.wav')} volume={musV} />
			<Sequence from={0}><Audio src={staticFile('sfx/whoosh.mp3')} volume={0.35} /></Sequence>
			<Sequence from={Math.round(0.5 * FPS)}><Audio src={staticFile('sfx/impact.mp3')} volume={0.35} /></Sequence>
			{starts.slice(1).map((s, i) => <Sequence key={i} from={Math.round((s - 0.2) * FPS)}><Audio src={staticFile('sfx/whoosh2.mp3')} volume={0.3} /></Sequence>)}
			<Sequence from={Math.round(endC * FPS)}><Audio src={staticFile('sfx/bigimpact.mp3')} volume={0.4} /></Sequence>
		</AbsoluteFill>
	);
};
