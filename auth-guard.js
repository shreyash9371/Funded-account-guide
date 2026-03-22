// auth-guard.js — Include this in ALL guide pages (firstpage, secondpage, etc.)
// Place this script tag at the TOP of body, before any content loads

(async function() {
  const SUPABASE_URL = 'https://issmkensdidzbwepleci.supabase.co';
  const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlzc21rZW5zZGlkemJ3ZXBsZWNpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQxNjI2MDMsImV4cCI6MjA4OTczODYwM30.pxsH5PVfbIF30w1NTSyEdWtumBmb9DyR0v8Kb72lg2w';

  // Hide page content until auth is confirmed
  document.documentElement.style.visibility = 'hidden';

  const { createClient } = supabase;
  const sb = createClient(SUPABASE_URL, SUPABASE_KEY);

  const { data: { session } } = await sb.auth.getSession();

  if (!session) {
    window.location.href = 'login.html';
    return;
  }

  const { data: profile } = await sb.from('profiles').select('approved').eq('id', session.user.id).single();

  if (!profile || profile.approved !== true) {
      window.location.href = 'pending.html';
      return;
  }

  // User is approved — show the page
  document.documentElement.style.visibility = 'visible';
})();
