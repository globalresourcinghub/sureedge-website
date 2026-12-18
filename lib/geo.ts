// Approximate visitor location from the geo headers Vercel adds to every request.
// Replaces the old plain-HTTP call to ip-api.com, so visitor IP addresses are no
// longer sent to a third-party lookup service. See the privacy policy, sections 3 and 5.

export type VisitorLocation = { city: string; region: string; country: string };

const UNKNOWN = 'Unknown';

function decodeHeader(value: string | null): string | null {
  if (!value) return null;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function countryName(code: string): string {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(code.toUpperCase()) || code;
  } catch {
    return code;
  }
}

/**
 * Reads x-vercel-ip-city (RFC 3986 encoded), x-vercel-ip-country-region
 * (ISO 3166-2 region code, e.g. "TX") and x-vercel-ip-country (ISO 3166-1
 * alpha-2). Outside Vercel (local dev) the headers are absent and every
 * field is "Unknown".
 */
export function locationFromHeaders(headers: Headers): VisitorLocation {
  const city = decodeHeader(headers.get('x-vercel-ip-city'));
  const region = decodeHeader(headers.get('x-vercel-ip-country-region'));
  const country = decodeHeader(headers.get('x-vercel-ip-country'));
  return {
    city: city || UNKNOWN,
    region: region || UNKNOWN,
    country: country ? countryName(country) : UNKNOWN,
  };
}
