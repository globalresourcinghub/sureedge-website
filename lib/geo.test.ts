import { describe, it, expect } from 'vitest';
import { locationFromHeaders } from './geo';

describe('locationFromHeaders', () => {
  it('reads and decodes the Vercel geo headers', () => {
    const h = new Headers({
      'x-vercel-ip-city': 'S%C3%A3o%20Paulo',
      'x-vercel-ip-country-region': 'SP',
      'x-vercel-ip-country': 'BR',
    });
    expect(locationFromHeaders(h)).toEqual({ city: 'São Paulo', region: 'SP', country: 'Brazil' });
  });

  it('returns Unknown when the headers are absent (local dev)', () => {
    expect(locationFromHeaders(new Headers())).toEqual({ city: 'Unknown', region: 'Unknown', country: 'Unknown' });
  });

  it('keeps a malformed value rather than throwing', () => {
    const h = new Headers({ 'x-vercel-ip-city': '%E0%A4%A', 'x-vercel-ip-country': 'ZZZ' });
    const loc = locationFromHeaders(h);
    expect(loc.city).toBe('%E0%A4%A');
    expect(typeof loc.country).toBe('string');
  });
});
