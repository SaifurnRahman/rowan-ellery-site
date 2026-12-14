import { NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';

const REQUIRED = ['name', 'organization', 'email', 'event_date', 'location'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  for (const k of REQUIRED) {
    if (!body[k] || String(body[k]).trim() === '') {
      return NextResponse.json({ error: `Missing ${k}.` }, { status: 400 });
    }
  }
  if (!EMAIL.test(body.email)) {
    return NextResponse.json({ error: 'Invalid email.' }, { status: 400 });
  }

  const row = {
    name: String(body.name).slice(0, 120),
    organization: String(body.organization).slice(0, 160),
    email: String(body.email).slice(0, 160),
    event_date: body.event_date,
    location: String(body.location).slice(0, 160),
    audience: body.audience ? String(body.audience).slice(0, 40) : null,
    format: body.format ? String(body.format).slice(0, 60) : null,
    budget: body.budget ? String(body.budget).slice(0, 40) : null,
    message: body.message ? String(body.message).slice(0, 2000) : null,
  };

  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from('inquiries').insert(row);
    if (error) {
      console.error(error);
      return NextResponse.json({ error: 'Could not save. Try again.' }, { status: 500 });
    }
  }
  return NextResponse.json({ ok: true, stored: Boolean(sb) });
}
