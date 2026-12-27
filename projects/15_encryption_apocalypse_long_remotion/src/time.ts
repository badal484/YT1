import TL from './data/long_timeline.json';
export const FPS = 30;
export type Item = {id: string; type: string; s: number; e: number; label?: string};
export const ITEMS = TL.items as Item[];
export const WORDS = TL.words as {seg: string; line: number; w: string; s: number; e: number}[];
export const LINES = TL.lines as {seg: string; i: number; s: number; e: number; text: string}[];
export const DURATION = TL.duration;
export const item = (id: string) => ITEMS.find((x) => x.id === id)!;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9₹%.]/g, '');
/** absolute time of the n-th word in a segment starting with `w` (after optional line index) */
export const W = (seg: string, w: string, n = 0, line?: number) => {
	const c = WORDS.filter((x) => x.seg === seg && (line === undefined || x.line === line) && norm(x.w).startsWith(norm(w)));
	if (!c.length) throw new Error(`word ${seg}/${w}/${n}/${line} not found`);
	return c[Math.min(n, c.length - 1)].s;
};
export const LN = (seg: string, i: number) => LINES.find((l) => l.seg === seg && l.i === i)!;
export const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const P = (t: number, a: number, d: number) => cl((t - a) / d);
export const eo = (x: number) => 1 - Math.pow(1 - x, 3);
export const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const back = (x: number) => {const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);};
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const rnd = (i: number) => {const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x);};
/** fade window */
export const win = (t: number, a: number, b: number, fi = 0.3, fo = 0.3) => Math.min(P(t, a, fi), 1 - P(t, b - fo, fo));
/** safe word time: n-th word starting with w inside line `line` of seg; falls back to the line start */
export const WL = (seg: string, line: number, w: string, n = 0) => {
	const c = WORDS.filter((x) => x.seg === seg && x.line === line && norm(x.w).startsWith(norm(w)));
	return c.length ? c[Math.min(n, c.length - 1)].s : LN(seg, line).s;
};
