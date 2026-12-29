import { createClient } from "@supabase/supabase-js";

const FALLBACK_URL = "https://pfrijebuxtlpynqccjgx.supabase.co";
const FALLBACK_PUBLISHABLE_KEY = "sb_publishable_zdOjiYssvAGeJgDIf4S4rg_4h97npwA";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || FALLBACK_URL;
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || FALLBACK_PUBLISHABLE_KEY;

export const supabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = supabaseConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : null;
