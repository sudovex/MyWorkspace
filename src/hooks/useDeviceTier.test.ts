import { afterEach, describe, expect, it, vi } from 'vitest';
import { detectTier } from './useDeviceTier';

function device(options: {
  cores: number;
  memory?: number;
  touch: boolean;
  renderer?: string;
}) {
  vi.stubGlobal('window', {
    location: { search: '' },
    WebGLRenderingContext: class {},
    matchMedia: () => ({ matches: options.touch }),
  });
  vi.stubGlobal('navigator', {
    hardwareConcurrency: options.cores,
    deviceMemory: options.memory,
  });
  vi.stubGlobal('document', {
    createElement: () => ({
      getContext: () => ({
        getExtension: () => ({ UNMASKED_RENDERER_WEBGL: 1 }),
        getParameter: () => options.renderer ?? 'Apple GPU',
      }),
    }),
  });
}

describe('detectTier', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('gives every iPhone the room (Safari always reports 4 cores there)', () => {
    device({ cores: 4, touch: true });
    expect(detectTier()).toBe('medium');
  });

  it('keeps truly small phones and software renderers on the terminal', () => {
    device({ cores: 8, memory: 2, touch: true });
    expect(detectTier()).toBe('low');
    device({ cores: 8, touch: false, renderer: 'Google SwiftShader' });
    expect(detectTier()).toBe('low');
  });

  it('gives a capable laptop everything', () => {
    device({ cores: 8, memory: 8, touch: false });
    expect(detectTier()).toBe('high');
  });
});
