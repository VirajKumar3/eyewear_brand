import { createClient } from '@supabase/supabase-js';

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const rawKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Robust check to ensure we only use the provided URL if it's a valid format.
// This prevents crashes if placeholders like "YOUR_SUPABASE_URL" are left in .env.local.
const isValidUrl = rawUrl && rawUrl.startsWith('http');

const supabaseUrl = isValidUrl ? rawUrl : 'https://placeholder-id.supabase.co';
const supabaseAnonKey = isValidUrl ? rawKey : 'placeholder-key';

if (process.env.NEXT_PUBLIC_USE_SUPABASE === 'true' && !isValidUrl) {
  console.warn('⚠️ Supabase is enabled in .env.local but NEXT_PUBLIC_SUPABASE_URL is missing or invalid. Falling back to placeholder client.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey!);
