import { NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req) {
  let email = '';
  try {
    ({ email = '' } = await req.json());
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  email = String(email).trim().toLowerCase().slice(0, 160);
  if (!EMAIL.test(email)) {
    return NextResponse.json({ error: 'Enter a valid email.' }, { status: 400 });
  }

  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from('subscribers').upsert({ email }, { onConflict: 'email' });
    if (error) {
      console.error(error);
      return NextResponse.json({ error: 'Could not subscribe. Try again.' }, { status: 500 });
    }
  }
  return NextResponse.json({ ok: true });
}
