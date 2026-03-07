import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SPABASE_DATA_URL!,
    process.env.NEXT_PUBLIC_SPABASE_PUBLISHABLE_KEY!
  );
}
