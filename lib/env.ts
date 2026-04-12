export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabasePublishableKey:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  supabaseServerKey:
    process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY,
  geminiApiKey: process.env.GEMINI_API_KEY,
  sentryDsn: process.env.SENTRY_DSN,
};

export function hasSupabase() {
  return Boolean(env.supabaseUrl && env.supabasePublishableKey);
}

export function hasSupabaseServiceRole() {
  return Boolean(
    env.supabaseUrl &&
      env.supabasePublishableKey &&
      env.supabaseServerKey,
  );
}

export function hasGemini() {
  return Boolean(env.geminiApiKey);
}
