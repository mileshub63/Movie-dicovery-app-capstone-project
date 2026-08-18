import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true, // keep the user logged in across refreshes
      autoRefreshToken: true, // silently refresh the access token
      detectSessionInUrl: true, // required for email verification & password reset links
    },
  }
);
