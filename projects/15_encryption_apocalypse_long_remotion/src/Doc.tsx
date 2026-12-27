import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {ITEMS, FPS} from './time';
import {ClipFrame} from './Clip';
import {S01} from './S01';
import {S02} from './S02';
import {S03} from './S03';
import {S04} from './S04';
import {S05} from './S05';
import {S06} from './S06';
import {S07} from './S07';
const SEGS: Record<string, React.FC<any>> = {seg_01: S01, seg_02: S02, seg_03: S03, seg_04: S04, seg_05: S05, seg_06: S06, seg_07: S07};
const Scene: React.FC<{id: string}> = ({id}) => {
	const f = useCurrentFrame(); const it = ITEMS.find((x) => x.id === id)!; const t = it.s + f / FPS;
	if (it.type === 'clip') return <ClipFrame it={it} t={t} f={f} />;
	const S = SEGS[id]; return S ? <S it={it} t={t} f={f} /> : <AbsoluteFill style={{background: '#07080B', color: '#fff', fontSize: 60, alignItems: 'center', justifyContent: 'center'}}>{id}</AbsoluteFill>;
};
export const Doc: React.FC = () => (
	<AbsoluteFill style={{background: '#07080B'}}>
		{ITEMS.map((it, i) => {
			const nx = ITEMS[i + 1]; const from = Math.round(it.s * FPS); const to = nx ? Math.round(nx.s * FPS) : Math.round((it.e + 2.5) * FPS);
			return <Sequence key={it.id} from={from} durationInFrames={to - from}><Scene id={it.id} /></Sequence>;
		})}
	</AbsoluteFill>
);
