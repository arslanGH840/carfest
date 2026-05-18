import { createClient } from '@supabase/supabase-js'

// Server-side client — never expose service key to the browser
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
)
