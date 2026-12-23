/**
 * The colours the neon sign can burn in. Clicking the sign steps through
 * them, and the light it is paired with — the wash behind the monitor and the
 * strip along the desk — changes with it, so the whole room takes the colour.
 *
 * `glow` is CSS (painted into the sign's texture); `wash`, `strip` are linear
 * RGB for unlit surfaces; `bias` colours the real light behind the monitor.
 */
export interface NeonColour {
  id: string;
  label: string;
  /** The gas: the halo around the tube, "r,g,b". */
  glow: string;
  /** The tube's hot core. */
  core: string;
  wash: readonly [number, number, number];
  bias: string;
  /** The halo painted behind the monitor, "r,g,b". */
  halo: string;
  strip: readonly [number, number, number];
}

export const NEON_COLOURS: readonly [NeonColour, ...NeonColour[]] = [
  {
    id: 'pink',
    label: 'Pink',
    glow: '255,105,180',
    core: '#fff2f8',
    wash: [1.0, 0.22, 0.6],
    bias: '#6f66ff',
    halo: '120,120,255',
    strip: [1.3, 0.9, 3.0],
  },
  {
    id: 'cyan',
    label: 'Cyan',
    glow: '70,215,255',
    core: '#effcff',
    wash: [0.12, 0.72, 1.0],
    bias: '#1f8dff',
    halo: '60,160,255',
    strip: [0.4, 1.7, 2.9],
  },
  {
    id: 'amber',
    label: 'Amber',
    glow: '255,165,60',
    core: '#fff8ea',
    wash: [1.0, 0.48, 0.12],
    bias: '#ff6a3c',
    halo: '255,120,70',
    strip: [3.0, 1.2, 0.45],
  },
  {
    id: 'green',
    label: 'Green',
    glow: '80,255,150',
    core: '#effff5',
    wash: [0.16, 0.95, 0.42],
    bias: '#12c48b',
    halo: '50,215,150',
    strip: [0.45, 2.6, 1.3],
  },
  {
    id: 'red',
    label: 'Red',
    glow: '255,70,80',
    core: '#fff0f0',
    wash: [1.0, 0.13, 0.17],
    bias: '#e0304f',
    halo: '235,60,90',
    strip: [3.0, 0.5, 0.7],
  },
];

export function neonColour(index: number): NeonColour {
  return NEON_COLOURS[index] ?? NEON_COLOURS[0];
}

/** Index of the colour called `name`, or -1. */
export function neonIndex(name: string): number {
  return NEON_COLOURS.findIndex((colour) => colour.id === name.toLowerCase());
}

export const NEON_STORAGE_KEY = 'workspace-os:neon';
export const FOUND_STORAGE_KEY = 'workspace-os:found';
