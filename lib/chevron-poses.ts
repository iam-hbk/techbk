/** Arrangements of the TecHBK mark's four capsules, in the logo's own units (200 by 142). */

export type Cap = { x: number; y: number; a: number; l: number; o?: number };
/** A pose is four capsules, or a function of the drawing's width in units. */
export type Pose = Cap[] | ((wu: number) => Cap[]);

export const T = 35; // capsule thickness

// Order everywhere: left-upper, left-lower, right-upper, right-lower.
export const LOGO: Cap[] = [
  { x: 45.5, y: 45, a: -44.4, l: 79, o: 1 },
  { x: 48.8, y: 99.5, a: 40, l: 78, o: 0.55 },
  { x: 151.2, y: 42.6, a: 40, l: 78, o: 0.55 },
  { x: 154.5, y: 96.9, a: -44.4, l: 79, o: 1 },
];

/** The mark centred in a drawing of any width. */
export const logoIn = (wu: number): Cap[] =>
  LOGO.map((c) => ({ ...c, x: c.x + (wu - 200) / 2 }));

/** "< ... >": the two halves pushed to the drawing's ends. */
export const split = (wu: number): Cap[] =>
  LOGO.map((c, i) => ({ ...c, x: i < 2 ? c.x : c.x + wu - 200 }));

/** Loose pieces, before they come together. */
export const SCATTER: Cap[] = [
  { x: -150, y: -40, a: 20, l: 30, o: 0.3 },
  { x: 120, y: 250, a: 110, l: 40, o: 0.25 },
  { x: 330, y: -60, a: -70, l: 20, o: 0.25 },
  { x: -60, y: 230, a: 160, l: 50, o: 0.3 },
];

/** A check mark, with the lighter pair as its shadow. */
export const CHECK: Cap[] = [
  { x: 57.5, y: 97.5, a: 45, l: 49, o: 1 },
  { x: 67.5, y: 107.5, a: 45, l: 49, o: 0.3 },
  { x: 127.5, y: 80, a: -46.6, l: 124, o: 0.3 },
  { x: 117.5, y: 70, a: -46.6, l: 124, o: 1 },
];

/** Two carets pointing up: going live, rising. */
export const RISE: Cap[] = [
  { x: 72.5, y: 42.5, a: -45, l: 78, o: 1 },
  { x: 72.5, y: 102.5, a: -45, l: 78, o: 0.45 },
  { x: 127.5, y: 102.5, a: 45, l: 78, o: 0.45 },
  { x: 127.5, y: 42.5, a: 45, l: 78, o: 1 },
];

/** ">>": next, the lighter one trailing. */
export const FORWARD: Cap[] = [
  { x: 120, y: 51, a: 45, l: 56, o: 1 },
  { x: 50, y: 51, a: 45, l: 56, o: 0.45 },
  { x: 50, y: 91, a: -45, l: 56, o: 0.45 },
  { x: 120, y: 91, a: -45, l: 56, o: 1 },
];

