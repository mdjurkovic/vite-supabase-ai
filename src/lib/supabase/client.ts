import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// This client is safe to use in the browser (it uses your Anon Key)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
