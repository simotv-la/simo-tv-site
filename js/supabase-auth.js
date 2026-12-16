// UGEEN Supabase Auth + Disposable/Fake Email Protection
(function () {
  var SUPABASE_URL = 'https://rgsodvhkdcofpgcevctu.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_QcrM3oOAJa2Hyi-2RUe6ug_Kjo1GDXk';

  if (window.supabase && typeof window.supabase.createClient === 'function') {
    window.ugeenSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  }

  var BLOCKED_DOMAINS = new Set([
    'tempmail.com', 'temp-mail.org', 'temp-mail.io', '10minutemail.com', '10minutemail.net',
    'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org', 'guerrillamailblock.com',
    'sharklasers.com', 'mailinator.com', 'yopmail.com', 'yopmail.fr', 'yopmail.net',
    'throwawaymail.com', 'getnada.com', 'trashmail.com', 'trashmail.net', 'dispostable.com',
    'maildrop.cc', 'fakeinbox.com', 'mohmal.com', 'emailondeck.com', 'mintemail.com',
    'tempmailo.com', 'burnermail.io', '33mail.com', 'mytemp.email', 'tmpmail.org',
    'tmpmail.net', 'crazymailing.com', 'dropmail.me', 'harakirimail.com', 'inboxbear.com',
    'mailnesia.com', 'spamgourmet.com', 'tempail.com', 'wegwerfemail.de', 'zetmail.com',
    'byom.de', 'mailcatch.com', 'tempr.email', 'discard.email', 'spambox.us',
    'mail.tm', 'mail.gw', 'emailfake.com', 'generator.email', 'tempinbox.com',
    'tmailinator.com', 'trashymail.com', 'whyspam.me', 'jetable.org', 'meltmail.com'
  ]);

  var BLOCKED_REGEX = /(tempmail|temp-mail|10min|yopmail|mailinator|guerrilla|trashmail|fakeinbox|mohmal|throwaway|dispos|burner)/i;

  window.ugeenValidateEmail = async function (email) {
    var clean = String(email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
      return { ok: false, message: 'صيغة البريد الإلكتروني غير صحيحة.' };
    }
    var domain = clean.split('@')[1];
    if (!domain || BLOCKED_DOMAINS.has(domain) || BLOCKED_REGEX.test(domain)) {
      return { ok: false, message: 'يُمنع التسجيل باستخدام بريد إلكتروني مؤقت أو وهمي.' };
    }
    // Check DNS MX record via Google Public DNS to ensure domain actually accepts email
    try {
      var controller = new AbortController();
      var timer = setTimeout(function () { controller.abort(); }, 3500);
      var res = await fetch('https://dns.google/resolve?name=' + encodeURIComponent(domain) + '&type=MX', {
        signal: controller.signal
      });
      clearTimeout(timer);
      if (res.ok) {
        var data = await res.json();
        if (data.Status === 3 || !data.Answer || data.Answer.length === 0) {
          return { ok: false, message: 'هذا البريد الإلكتروني غير حقيقي أو لا يستقبل رسائل التفعيل.' };
        }
      }
    } catch (e) {
      // If DNS lookup fails due to network, let server-side Supabase handle it
    }
    return { ok: true, email: clean };
  };

  window.ugeenInitHomeAuth = async function () {
    if (!window.ugeenSupabase) return;
    try {
      var res = await window.ugeenSupabase.auth.getSession();
      var session = res && res.data ? res.data.session : null;
      if (!session || !session.user) return;
      var user = session.user;
      var displayName = (user.user_metadata && user.user_metadata.username) || user.email || 'عضو UGEEN TV';
      var containers = document.querySelectorAll('.ugeen-member-actions, .ugeen-cta-actions .trial-button');
      containers.forEach(function (el) {
        el.innerHTML =
          '<span class="transparent-button" style="cursor:default;margin-left:10px;">مرحباً، ' +
          String(displayName).replace(/[<>&"']/g, '') +
          '</span>' +
          '<a href="#" class="transparent-button ugeen-logout-btn">تسجيل الخروج <i class="flaticon-left ml-xl-2"></i></a>';
      });
      document.querySelectorAll('.ugeen-logout-btn').forEach(function (btn) {
        btn.addEventListener('click', async function (e) {
          e.preventDefault();
          await window.ugeenSupabase.auth.signOut();
          window.location.reload();
        });
      });
    } catch (e) {}
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      if (document.querySelector('.ugeen-member-actions, .ugeen-cta-actions')) {
        window.ugeenInitHomeAuth();
      }
    });
  } else if (document.querySelector('.ugeen-member-actions, .ugeen-cta-actions')) {
    window.ugeenInitHomeAuth();
  }
})();
