import { createClient } from "@supabase/supabase-js";

import { env, hasSupabaseServiceRole } from "@/lib/env";

export function createServerSupabaseClient() {
  if (
    !hasSupabaseServiceRole() ||
    !env.supabaseUrl ||
    !env.supabaseServerKey
  ) {
    return null;
  }

  return createClient(env.supabaseUrl, env.supabaseServerKey);
}
