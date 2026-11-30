// Sanad visitor counter: counts app opens (total) and first opens per device.
// Runs silently; no visual change. Readers need no account.
(function () {
  try {
    if (!window.RIWAQ || !window.RIWAQ.SUPABASE_URL || !window.RIWAQ.SUPABASE_ANON_KEY) return;
    var API = window.RIWAQ.SUPABASE_URL.replace(/\/$/, '');
    var KEY = window.RIWAQ.SUPABASE_ANON_KEY;
    var isNew = false;
    try {
      if (!localStorage.getItem('sanad.seen')) { localStorage.setItem('sanad.seen', '1'); isNew = true; }
    } catch (e) {}
    fetch(API + '/rest/v1/rpc/record_visit', {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ new_device: isNew }),
      keepalive: true
    }).catch(function () {});
  } catch (e) {}
})();
