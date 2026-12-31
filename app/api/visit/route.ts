import { NextRequest, NextResponse } from 'next/server';
import { locationFromHeaders } from '@/lib/geo';

async function logVisit(data: object) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) return;
  try {
    await fetch(`${supabaseUrl}/rest/v1/page_visits`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
        'Prefer': 'return=minimal',
      },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    // silent fail
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const { page, referrer, userAgent } = await req.json();

    const location = locationFromHeaders(req.headers);

    await logVisit({
      ip,
      city: location.city,
      country: location.country,
      region: location.region,
      page: page || '/',
      referrer: referrer || '',
      user_agent: (userAgent || '').substring(0, 300),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false });
  }
}