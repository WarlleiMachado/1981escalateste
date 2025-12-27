import { createClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL as string) || (import.meta.env.VITE_SUPABASE_PUBLIC_URL as string);
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

const normalize = (u: string) => {
  if (!u) return '';
  try {
    const isHttps = typeof window !== 'undefined' && window.location && window.location.protocol === 'https:';
    let out = u.trim();
    if (isHttps && out.startsWith('http://')) out = 'https://' + out.replace(/^http:\/\//, '');
    out = out.replace(':8000', '').replace(':3000', '');
    return out;
  } catch {
    return u;
  }
};

const url = normalize(rawUrl);

export const supabase = createClient(url, anonKey);
