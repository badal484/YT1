import React from 'react';
import L from './data/logos.json';
export const Logo: React.FC<{name: string; size?: number; color?: string}> = ({name, size = 48, color = '#EAECEF'}) => {
	if (name === 'amazon') return (
		<svg width={size} height={size} viewBox="0 0 24 24"><text x="12" y="15" textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize="17" fill={color}>a</text><path d="M4.5 17.2 Q12 21.5 19.5 17.2" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" /><path d="M17.6 16.1 L19.8 17.0 L19.0 19.2" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>
	);
	const d = (L as any)[name]; if (!d) return null;
	return <svg width={size} height={size} viewBox={d.vb}>{d.paths.map(([p, o]: [string, number], i: number) => <path key={i} d={p} fill={color} opacity={o} />)}</svg>;
};
