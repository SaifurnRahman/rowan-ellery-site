import { createClient } from '@supabase/supabase-js';

// Server-only client. Returns null when env vars are missing,
// so the site still runs locally and on Vercel without a backend.
export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
