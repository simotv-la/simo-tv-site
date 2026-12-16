(function (window) {
  function safeString(value) { return (value || '').toString(); }

  // 1. Canvas Fingerprint
  function getCanvasFingerprint() {
    try {
      var canvas = document.createElement('canvas');
      var ctx = canvas.getContext('2d');
      if (!ctx) return '';
      canvas.width = 200; canvas.height = 50;
      ctx.textBaseline = 'top'; ctx.font = '14px "Arial"'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#f60'; ctx.fillRect(125, 1, 62, 20);
      ctx.fillStyle = '#069'; ctx.fillText('Ugeen,live,123!', 2, 15);
      ctx.fillStyle = 'rgba(102, 204, 0, 0.7)'; ctx.fillText('Ugeen,live,123!', 4, 17);
      return canvas.toDataURL();
    } catch (e) { return ''; }
  }

  // 2. WebGL Fingerprint
  function getWebGLFingerprint() {
    try {
      var canvas = document.createElement('canvas');
      var gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) return '';
      var debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      var vendor = debugInfo ? gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR);
      var renderer = debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      return vendor + '~' + renderer;
    } catch (e) { return ''; }
  }

  // 3. Audio Fingerprint
  function getAudioFingerprint() {
    try {
      var AudioContext = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!AudioContext) return '';
      var context = new AudioContext(1, 44100, 44100);
      return context.sampleRate || '';
    } catch (e) { return ''; }
  }

  // 4. Hybrid Check for Apple
  function isAppleDevice() {
    var nav = window.navigator || {};
    return /iPad|iPhone|iPod|Macintosh/i.test(nav.userAgent || '');
  }

  function getHybridStorageId() {
    try {
      var k = 'ugeenHybridId';
      var v = localStorage.getItem(k);
      if (!v) {
        v = Math.random().toString(36).substring(2) + Date.now().toString(36);
        localStorage.setItem(k, v);
      }
      return v;
    } catch (e) { return 'fallback'; }
  }

  function collectFingerprintParts() {
    var nav = window.navigator || {};
    var screenObj = window.screen || {};
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var parts = [
      safeString(nav.userAgent), safeString(nav.language), safeString(nav.platform),
      safeString(nav.hardwareConcurrency), safeString(nav.deviceMemory),
      safeString(screenObj.width), safeString(screenObj.height), safeString(screenObj.colorDepth),
      safeString(new Date().getTimezoneOffset()), safeString(tz),
      getCanvasFingerprint(), getWebGLFingerprint(), getAudioFingerprint()
    ];
    // getHybridStorageId is removed to make the fingerprint 100% deterministic based on hardware
    return parts.join('||');
  }

  function syncHash32(str) {
    var h1 = 2166136261, h2 = 3141592653, h3 = 1234567891, h4 = 987654321;
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      h1 ^= c; h1 += (h1 << 1) + (h1 << 4) + (h1 << 7) + (h1 << 8) + (h1 << 24);
      h2 ^= c; h2 += (h2 << 1) + (h2 << 5) + (h2 << 7) + (h2 << 9) + (h2 << 23);
      h3 ^= c; h3 += (h3 << 2) + (h3 << 4) + (h3 << 6) + (h3 << 10) + (h3 << 22);
      h4 ^= c; h4 += (h4 << 3) + (h4 << 5) + (h4 << 8) + (h4 << 11) + (h4 << 21);
    }
    var hex1 = ('00000000' + (h1 >>> 0).toString(16)).slice(-8);
    var hex2 = ('00000000' + (h2 >>> 0).toString(16)).slice(-8);
    var hex3 = ('00000000' + (h3 >>> 0).toString(16)).slice(-8);
    var hex4 = ('00000000' + (h4 >>> 0).toString(16)).slice(-8);
    return hex1 + hex2 + hex3 + hex4;
  }

  window.generateDeepFingerprintSync = function () {
    var storageKey = 'ugeenDeviceFingerprintV2';
    var savedFp = null;
    
    // 1. Recover from Deep Storage (Evercookie)
    try { savedFp = savedFp || localStorage.getItem(storageKey); } catch (e) {}
    try { savedFp = savedFp || sessionStorage.getItem(storageKey); } catch (e) {}
    try {
      if (!savedFp) {
        var match = document.cookie.match(new RegExp('(^| )' + storageKey + '=([^;]+)'));
        if (match) savedFp = match[2];
      }
    } catch (e) {}

    // Verify format
    var fullFp;
    if (savedFp && /^fp2_[a-f0-9]{32}$/i.test(savedFp)) {
      fullFp = savedFp;
    } else {
      // 2. Generate Hardware-only Fingerprint
      var raw = collectFingerprintParts();
      var hash = syncHash32(raw);
      fullFp = 'fp2_' + hash;
    }

    // 3. Force Sync across all Deep Storage
    try { localStorage.setItem(storageKey, fullFp); } catch (e) {}
    try { sessionStorage.setItem(storageKey, fullFp); } catch (e) {}
    try { document.cookie = storageKey + "=" + fullFp + "; max-age=315360000; path=/"; } catch (e) {}

    window.__securityFingerprint = fullFp;
    return fullFp;
  };

  // Pre-calculate on load
  window.generateDeepFingerprintSync();
})(window);

if(window.location.hostname == "allkaicerteam.com")
  window.location.href = "http://ugeen.live"
if(window.location.hostname == "ipsa.allkaicerteam.com")
  window.location.href = "http://ugeen.live"
if(window.location.hostname == "tv.allkaicerteam.com")
  window.location.href = "http://ugeen.live"
if(window.location.hostname == "iptv.allkaicerteam.com")
  window.location.href = "http://ugeen.live"


const listUri       = ['https://ugeen.live/api']
const baseUri       = listUri[Math.floor(Math.random() * listUri.length)]
const apiVersion    = 'v1'

const webSocketUri  = 'wss://ugeen.live'
var SOCKET;

const httpTimeout   = 15000
const jsonwebToken  = localStorage.jsonwebToken || ''

const stringUrl     = 'https://ugeen.live/get.php'
const download      = {
  username: '',
  password: '',
  type: ''
}

const messageTypes  = {
  bug: 'ØªØ¨Ù„ÙŠØº Ø¹Ù† Ù…Ø´Ø§ÙƒÙ„ Ø£Ùˆ Ø£Ø®Ø·Ø§Ø¡',
  idea: 'ÙÙƒØ±Ø© Ø£Ùˆ Ø¥Ù‚ØªØ±Ø§Ø­',
  support: 'Ø¥Ø³ØªÙØ³Ø§Ø±Ø§Øª Ùˆ ØªÙˆØ¶ÙŠØ­Ø§Øª',
  feedback: 'ØªÙ‚Ø¯ÙŠÙ… Ø±Ø£ÙŠ Ø­ÙˆÙ„ Ø§Ù„Ø®Ø¯Ù…Ø©',
  other: 'Ù…ÙˆØ¶ÙˆØ¹ Ø¢Ø®Ø±',
}

const path          = window.location.pathname
const page          = path.split("/").pop()
const publicPages   = ['signin.html', 'signup.html', 'activate.html', 'forgot.html', 'reset.html']
const isPublicPage  = publicPages.includes(page)

const listIcons     = ['male', 'female', 'human', 'identicon', 'initials', 'avataaars', 'jdenticon', 'gridy', 'bottts', 'micah']
const baseIcon      = listIcons[Math.floor(Math.random() * listIcons.length)]

const nf            = Intl.NumberFormat('en-GB')


function createSecurityDeviceId() {
  try {
    if (window.generateDeepFingerprintSync) {
      return window.generateDeepFingerprintSync();
    }
    const storageKey = 'ugeenDeviceFingerprintV2'
    const saved = localStorage.getItem(storageKey)
    if (saved && /^fp2_[a-f0-9]{32}$/i.test(saved))
      return saved

    const bytes = new Uint8Array(16)
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(bytes)
    } else {
      for (let i = 0; i < bytes.length; i++)
        bytes[i] = Math.floor(Math.random() * 256)
    }

    const value = 'fp2_' + Array.from(bytes).map(function (byte) {
      return byte.toString(16).padStart(2, '0')
    }).join('')

    localStorage.setItem(storageKey, value)
    return value
  } catch (error) {
    return ''
  }
}

function buildSecurityFingerprint() {
  return createSecurityDeviceId()
}

window.getSecurityFingerprint = function() {
  try {
    if (!window.__securityFingerprint)
      window.__securityFingerprint = buildSecurityFingerprint()
    return window.__securityFingerprint || ''
  } catch (error) {
    return ''
  }
}

$.ajaxPrefilter(function(options, originalOptions, jqXHR) {
  try {
    const url = String((options && options.url) || '')
    if (!url || !url.startsWith(baseUri))
      return

    const fingerprint = window.getSecurityFingerprint ? window.getSecurityFingerprint() : ''
    if (fingerprint)
      jqXHR.setRequestHeader('X-Device-Fingerprint', fingerprint)
  } catch (error) {}
})

$.wait = (ms) => {
  var defer = $.Deferred()
  setTimeout(() => defer.resolve(), ms)
  return defer
}

function reverseFormatNumber(value){
  return parseInt(value.toString().replace(/\D/g, ''))
}

$.count = (container, end) => {
  $({someValue: reverseFormatNumber($(container).text())}).animate({someValue: reverseFormatNumber(end)}, {
    duration: 1000,
    easing: 'linear',
    step: function() {
      $(container).text(nf.format(parseInt(this.someValue)))
    }
  })
}

$.sum = function(items, prop){
  return items.reduce( function(a, b){
      return a + b[prop];
  }, 0);
};

$.calcPc = function (n1, n2){
  return (parseFloat((n2 - n1) / n1 * 100).toFixed(2))
}

$.contactUs = function (){
  let category = ''
  $('.nk-app-root').after(`<div class="modal fade" tabindex="-1" id="feedback-category">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-body">
        <div class="justify-between gx-5 mb-3">
          <div>
            <h6 class="modal-title text-primary">Ù…Ø§Ù‡ÙŠ Ù†ÙˆØ¹ Ø§Ù„Ø±Ø³Ø§Ù„Ø© Ø§Ù„ØªÙŠ ØªÙˆØ¯ Ø¥Ø±Ø³Ø§Ù„Ù‡Ø§ØŸ</h6>
          </div>
          <div>
            <a href="#" class="btn btn-icon btn-trigger mr-n2 mt-n1" data-dismiss="modal" aria-label="Close">
              <em class="icon ni ni-cross"></em>
            </a>
          </div>
        </div>
        <ul class="btn-list-vr gx-2 gy-4 mt-3">
          <li>
            <a href="#" data-category="bug" data-dismiss="modal" data-toggle="modal" data-next-target="#feedback-form" class="btn btn-round btn-indc btn-lighter">
              <em class="icon text-primary ni ni-report"></em> 
              <span>ØªØ¨Ù„ÙŠØº Ø¹Ù† Ù…Ø´Ø§ÙƒÙ„ Ø£Ùˆ Ø£Ø®Ø·Ø§Ø¡</span>
              <em class="indc icon ni ni-chevron-right"></em>
            </a>
          </li>
          <li>
            <a href="#" data-category="support" data-dismiss="modal" data-toggle="modal" data-next-target="#feedback-form" class="btn btn-round btn-indc btn-lighter">
              <em class="icon text-primary ni ni-question"></em> 
              <span>Ø¥Ø³ØªÙØ³Ø§Ø±Ø§Øª Ùˆ ØªÙˆØ¶ÙŠØ­Ø§Øª</span>
              <em class="indc icon ni ni-chevron-right"></em>
            </a>
          </li>
          <li>
            <a href="#" data-category="feedback" data-dismiss="modal" data-toggle="modal" data-next-target="#feedback-form" class="btn btn-round btn-indc btn-lighter">
              <em class="icon text-primary ni ni-chat"></em>
              <span>ØªÙ‚Ø¯ÙŠÙ… Ø±Ø£ÙŠ Ø­ÙˆÙ„ Ø§Ù„Ø®Ø¯Ù…Ø©</span>
              <em class="indc icon ni ni-chevron-right"></em>
            </a>
          </li>
          <li>
            <a href="#" data-category="other" data-dismiss="modal" data-toggle="modal" data-next-target="#feedback-form" class="btn btn-round btn-indc btn-lighter">
              <em class="icon text-primary ni ni-policy"></em> 
              <span>Ù…ÙˆØ¶ÙˆØ¹ Ø¢Ø®Ø±</span>
              <em class="indc icon ni ni-chevron-right"></em>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>

<div class="modal fade" tabindex="-1" id="feedback-form">
  <div class="modal-dialog" role="document">
      <div class="modal-content">
          <div class="modal-body">
              <div class="justify-between gx-5 mb-3">
                  <div>
                      <h6 class="modal-title text-primary">Ø£ÙƒØªØ¨ Ø±Ø³Ø§Ù„ØªÙƒ</h6>
                  </div>
                  <div>
                      <a href="#" class="btn btn-icon btn-trigger mr-n2 mt-n1" data-dismiss="modal" aria-label="Close">
                          <em class="icon ni ni-cross"></em>
                      </a>
                  </div>
              </div>
              <form id="contact-us" action="#">
                  <textarea id="contact-message" class="form-control no-resize pt-3" placeholder="Ø£ÙƒØªØ¨ Ø±Ø³Ø§Ù„ØªÙƒ Ù‡Ù†Ø§ ..."></textarea>
                  <div class="align-center justify-between mt-3">
                      <a href="#" class="link link-sm"> </a>
                      <ul class="btn-toolbar g-1">
                          <li><a href="#" class="btn btn-light" data-dismiss="modal" aria-label="Close">Ø¥Ù„ØºØ§Ø¡</a></li>
                          <li><button type="submit" class="btn btn-primary btn-contact-us">Ø¥Ø±Ø³Ù€Ù€Ø§Ù„</button></li>
                      </ul>
                  </div>
              </form>
          </div>
          <div class="modal-footer bg-light justify-content-center py-1">
              <div class="sub-text contact-us-error">ÙŠØ±Ø¬Ù‰ Ø§Ù„ÙƒØªØ§Ø¨Ø© Ø¨Ø§Ù„Ù„ØºØ© Ø§Ù„Ø¹Ø±Ø¨ÙŠØ© ÙÙ‚Ø·.</div>
          </div>
      </div>
  </div>
</div>`)

  
  $(document).on('click', 'a[data-next-target="#feedback-form"]', function(event){
    event.preventDefault()

    category = $(this).attr('data-category')
    setTimeout(_ => {
      $("#feedback-form").modal('show')
    }, 1)
  })

  $(document).on('submit', '#contact-us', function(event){
    event.preventDefault()

    $(".contact-us-error").removeClass('text-danger')
    $(".contact-us-error").text('')
    
    $('.btn-contact-us').prop('disabled', true)
    $('.btn-contact-us').html(`<em class='icon ni ni-loader spin'></em>`)

    const message = $('#contact-message').val()

    $.wait(750).then(() => {
      $.ajax({
        type: 'POST',
        url: `${baseUri}/${apiVersion}/feedbacks`,
        headers: {
          'Authorization': `Bearer ${jsonwebToken}`,
          'Host': baseUri,
          'Accept': 'application/json',
          'Accept-Encoding': 'gzip, deflate, br',
          'Connection': 'keep-alive',
        },
        timeout: httpTimeout,
        data: {
          category,
          message
        },
        success: (response) => {
          $(".contact-us-error").addClass('text-success')
          $(".contact-us-error").text('ØªÙ… Ø¥Ø±Ø³Ø§Ù„ Ø±Ø³Ø§Ù„ØªÙƒ Ø¨Ù†Ø¬Ø§Ø­')
          $('#contact-message').prop('disabled', true)
          $('.btn-contact-us').text('ØªÙ…')

          setTimeout(_ => {
            $("#feedback-form").modal('hide')
          }, 7500)
        },
        error: (jqXHR, textStatus, errorThrown ) => {
          $(".contact-us-error").addClass('text-danger')
          $(".contact-us-error").text(jqXHR.responseJSON ? jqXHR.responseJSON.message : 'Ø®Ø§ØµÙŠØ© Ø§Ù„Ù…Ø±Ø§Ø³Ù„Ø© ØºÙŠØ± Ù…ØªÙˆÙØ±Ø© Ø­Ø§Ù„ÙŠØ§Ù‹')
          $('.btn-contact-us').prop('disabled', false)
          $('.btn-contact-us').html(`Ø¥Ø±Ø³Ù€Ø§Ù„`)
        }
      })//$.post
    }) //$.wait
  })
}

function getParameterByName(name, url = window.location.href) {
  name = name.replace(/[\[\]]/g, '\\$&');
  var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
      results = regex.exec(url);
  if (!results) return null;
  if (!results[2]) return '';
  return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

function gravatar(email, size, default_image, allowed_rating, force_default){
    email = typeof email !== 'undefined' ? email : 'example@email.com'
    size = (size >= 1 && size <= 2048) ? size : 80
    default_image = typeof default_image !== 'undefined' ? default_image : 'mm'
    allowed_rating = typeof allowed_rating !== 'undefined' ? allowed_rating : 'g'
    force_default = force_default === true ? 'y' : 'n'

    return ("https://avatars.dicebear.com/api/"+baseIcon+"/" + md5(email.toLowerCase().trim()) + ".svg?size=" + size + "&default=" + encodeURIComponent(default_image) + "&rating=" + allowed_rating + (force_default === 'y' ? "&forcedefault=" + force_default : ''))
}

$('document').ready(function () {
  if(!jsonwebToken && !isPublicPage)
    window.location.href = './signin.html'

  if( (new Date().getTime() / 1000) > localStorage.authExpire ){
    localStorage.removeItem('jsonwebToken')
    localStorage.removeItem('authExpire')
    localStorage.removeItem('username')
    localStorage.removeItem('email')
    localStorage.removeItem('status')
    $.get({url: `./cookie.php`,timeout: httpTimeout})
    window.location.href = './signin.html'
  }

  $('.user-name').text(localStorage.username)
  $('.user-email').text(localStorage.email)
  if (localStorage.status == 1) $('.user-status-text').addClass('text-success').text('Ù…ÙØ¹Ù„')
  else if (localStorage.status == 5) $('.user-status-text').addClass('text-warning').text('Ù…Ø¹Ø·Ù„')
  else if (localStorage.status == 9) $('.user-status-text').addClass('text-danger').text('Ù…Ø­Ø¸ÙˆØ±')
  else $('.user-status-text').addClass('text-muted').text('ØªÙØ¹ÙŠÙ„ Ø§Ø³ØªØ«Ù†Ø§Ø¦ÙŠ')

  $.contactUs()

  $('body').tooltip({
    selector: '[data-toggle="tooltip"]',
    html: true
  })

  $('.logout').click(event => {
    event.preventDefault()

    localStorage.removeItem('jsonwebToken')
    localStorage.removeItem('authExpire')
    localStorage.removeItem('username')
    localStorage.removeItem('email')
    localStorage.removeItem('status')

    $.get({url: `./cookie.php`,timeout: httpTimeout})

    window.location.href = './signin.html'
  })

  $('.aside-toggle').click(event => {
    $('.nk-aside').toggleClass('content-active')
    $(".toggle-overlay").toggleClass('d-none')
  })
  $(".toggle-overlay").on("click", () => {
    $(".nk-aside").removeClass("content-active")
    $(".toggle-overlay").addClass('d-none')
  })
  
  $('.toggle-expand').click(event => {
    $(this).toggleClass('active')
    $('.toggle-expand-content').slideToggle()
  })

  try {
    SOCKET = io(webSocketUri,{
      cors: { origin: '*' },
      query: { token: jsonwebToken },
      rememberUpgrade: true,
      transports: ['websocket'],
      secure: true,
      rejectUnauthorized: false,
      reconnection: true,
      reconnectionDelay: 3000,
      reconnectionDelayMax: 10000,
      reconnectionAttempts: Infinity,
      timeout: 10000,
    })
    SOCKET.on('connect', function (msg) {
      $('.nk-header').animate({ top: '0px' }, 150)
      $('.monitor-status').removeClass('badge-secondary badge-danger').addClass('badge-success')
      $('.monitor-status-text').removeClass('text-danger').addClass('text-success')
      $('.apps-status').removeClass('badge-secondary badge-danger').addClass('badge-success')
      $('.apps-status-text').removeClass('text-danger').addClass('text-success')
    })
    SOCKET.on('connect_error', function (msg) {
      $('.nk-header').animate({ top: '33.45px' }, 150)
      $('.monitor-status').removeClass('badge-success badge-secondary').addClass('badge-danger')
      $('.monitor-status-text').removeClass('text-success').addClass('text-danger')
      $('.apps-status').removeClass('badge-success badge-secondary').addClass('badge-danger')
      $('.apps-status-text').removeClass('text-success').addClass('text-danger')
    })
    SOCKET.on('disconnect', function (msg) {
      $('.nk-header').animate({ top: '33.45px' }, 150)
      $('.monitor-status').removeClass('badge-success badge-secondary').addClass('badge-danger')
      $('.monitor-status-text').removeClass('text-success').addClass('text-danger')
      $('.apps-status').removeClass('badge-success badge-secondary').addClass('badge-danger')
      $('.apps-status-text').removeClass('text-success').addClass('text-danger')
    })

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && SOCKET && SOCKET.connected === false) {
        try { SOCKET.connect() } catch (e) {}
      }
    })

    window.addEventListener('focus', function () {
      if (SOCKET && SOCKET.connected === false) {
        try { SOCKET.connect() } catch (e) {}
      }
    })
  } catch (error) {}
})


/* UGEEN: Clear generator cache/cookies from this browser only */
var ugeenClearGeneratorCacheRunning = false

function ugeenClearGeneratorCache(e) {
  if (e) {
    e.preventDefault()
    e.stopPropagation()
    if (e.stopImmediatePropagation) e.stopImmediatePropagation()
  }

  if (ugeenClearGeneratorCacheRunning) return false
  ugeenClearGeneratorCacheRunning = true

  var ok = window.confirm(
    'Ø³ÙŠØªÙ… Ù…Ø³Ø­ ÙƒØ§Ø´ ÙˆÙƒÙˆÙƒÙŠØ² Ø§Ù„Ù…ÙˆÙ„Ø¯ Ù…Ù† Ù‡Ø°Ø§ Ø§Ù„Ø¬Ù‡Ø§Ø² ÙÙ‚Ø·.\n' +
    'Ù„Ù† ÙŠØªÙ… Ø­Ø°Ù Ø­Ø³Ø§Ø¨Ùƒ Ø£Ùˆ ØªØºÙŠÙŠØ± Ø§Ø´ØªØ±Ø§ÙƒÙƒ.\n' +
    'Ø¨Ø¹Ø¯Ù‡Ø§ Ø³ØªØ­ØªØ§Ø¬ Ù„ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„ Ù…Ù† Ø¬Ø¯ÙŠØ¯.\n\n' +
    'Ù‡Ù„ ØªØ±ÙŠØ¯ Ø§Ù„Ù…ØªØ§Ø¨Ø¹Ø©ØŸ'
  )

  if (!ok) {
    ugeenClearGeneratorCacheRunning = false
    return false
  }

  try {
    localStorage.clear()
  } catch (err) {}

  try {
    sessionStorage.clear()
  } catch (err) {}

  try {
    document.cookie.split(';').forEach(function (cookie) {
      var name = cookie.split('=')[0].trim()
      if (!name) return

      document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'
      document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=' + window.location.hostname

      if (window.location.hostname.indexOf('.') !== -1) {
        document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.' + window.location.hostname
      }
    })
  } catch (err) {}

  function finish() {
    window.location.href = './signin.html?fresh=' + Date.now()
  }

  function clearCacheStorageThenFinish() {
    try {
      if (!('caches' in window)) {
        finish()
        return
      }

      caches.keys()
        .then(function (names) {
          return Promise.all(names.map(function (name) {
            return caches.delete(name)
          }))
        })
        .then(finish)
        .catch(finish)
    } catch (err) {
      finish()
    }
  }

  try {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations()
        .then(function (registrations) {
          return Promise.all(registrations.map(function (registration) {
            return registration.unregister()
          }))
        })
        .then(clearCacheStorageThenFinish)
        .catch(clearCacheStorageThenFinish)
    } else {
      clearCacheStorageThenFinish()
    }
  } catch (err) {
    finish()
  }

  return false
}

$(document)
  .off('click.ugeenClearGeneratorCache touchend.ugeenClearGeneratorCache pointerup.ugeenClearGeneratorCache', '.js-clear-generator-cache')
  .on('click.ugeenClearGeneratorCache touchend.ugeenClearGeneratorCache pointerup.ugeenClearGeneratorCache', '.js-clear-generator-cache', ugeenClearGeneratorCache)




// ==========================================================
// ميزة فك تعليق المشغل وإنعاش الاتصال (Universal Sidebar Action)
// ==========================================================
var ugeenKillConnectionRunning = false;

function ugeenKillConnectionHandler(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
  }

  if (ugeenKillConnectionRunning) return false;

  var ok = window.confirm(
    "هل تريد فك تعليق المشغل وإنعاش الاتصال؟\n\n" +
    "سيتم إنهاء أي اتصال معلق للبث حالياً فوراً حتى تتمكن من تشغيل قناتك مباشرة."
  );

  if (!ok) return false;

  ugeenKillConnectionRunning = true;
  var $btn = $('.js-kill-user-connection');
  var originalHtml = $btn.html();
  $btn.html('<span class="nk-menu-icon"><em class="icon ni ni-loader"></em></span><span class="nk-menu-text">جاري فك التعليق...</span>');

  var token = localStorage.getItem('jsonwebToken') || localStorage.getItem('token') || (window.getCookie ? window.getCookie('jsonwebToken') : '') || '';

  fetch('/api/v1/subscriptions/kill-connection', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    },
    body: JSON.stringify({})
  })
  .then(function(res) {
    return res.json().then(function(data) { return { status: res.status, ok: res.ok, data: data }; });
  })
  .then(function(result) {
    $btn.html(originalHtml);
    if (result.ok && result.data && result.data.success) {
      window.alert("تم فك تعليق المشغل بنجاح!\nيمكنك الآن تشغيل قناتك على المشغل فوراً.");
      var countdown = 30;
      var timer = setInterval(function() {
        countdown--;
        if (countdown <= 0) {
          clearInterval(timer);
          ugeenKillConnectionRunning = false;
          $btn.html(originalHtml);
        } else {
          $btn.html('<span class="nk-menu-icon"><em class="icon ni ni-clock"></em></span><span class="nk-menu-text">انتظار (' + countdown + ' ث)</span>');
        }
      }, 1000);
    } else {
      ugeenKillConnectionRunning = false;
      var msg = (result.data && result.data.message) ? result.data.message : 'حدث خطأ أثناء فك التعليق، يرجى المحاولة لاحقاً.';
      window.alert(msg);
    }
  })
  .catch(function() {
    ugeenKillConnectionRunning = false;
    $btn.html(originalHtml);
    window.alert('تعذر الاتصال بالسيرفر، يرجى التأكد من اتصال الإنترنت.');
  });
}

$(document)
  .off('click.ugeenKillConnection touchend.ugeenKillConnection pointerup.ugeenKillConnection', '.js-kill-user-connection')
  .on('click.ugeenKillConnection touchend.ugeenKillConnection pointerup.ugeenKillConnection', '.js-kill-user-connection', ugeenKillConnectionHandler);
