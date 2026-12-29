/**
 * Browser Supabase client for the static portfolio.
 * Uses the public project URL and publishable key only — never a secret/service_role key.
 * GitHub Pages cannot read .env at runtime, so these public values are the source of truth.
 */
(function (global) {
  "use strict";

  var SUPABASE_URL = "https://pfrijebuxtlpynqccjgx.supabase.co";
  var SUPABASE_PUBLISHABLE_KEY = "sb_publishable_zdOjiYssvAGeJgDIf4S4rg_4h97npwA";

  function getClient() {
    if (global.__likaraynahSupabase) return global.__likaraynahSupabase;
    if (!global.supabase || typeof global.supabase.createClient !== "function") {
      return null;
    }
    global.__likaraynahSupabase = global.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_PUBLISHABLE_KEY
    );
    return global.__likaraynahSupabase;
  }

  global.LikaraynahSupabase = {
    url: SUPABASE_URL,
    getClient: getClient,
  };
})(window);
