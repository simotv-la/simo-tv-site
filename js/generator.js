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
    parts.push(getHybridStorageId());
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
    var raw = collectFingerprintParts();
    var hash = syncHash32(raw);
    var fullFp = 'fp2_' + hash;
    try {
      localStorage.setItem('ugeenDeviceFingerprintV2', fullFp);
    } catch (e) {}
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



function createGuestSecurityDeviceId() {
  try {
    if (window.generateDeepFingerprintSync) {
      return window.generateDeepFingerprintSync();
    }
    var storageKey = 'ugeenDeviceFingerprintV2'
    var saved = window.localStorage.getItem(storageKey)
    if (saved && /^fp2_[a-f0-9]{32}$/i.test(saved))
      return saved

    var bytes = new Uint8Array(16)
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(bytes)
    } else {
      for (var i = 0; i < bytes.length; i++)
        bytes[i] = Math.floor(Math.random() * 256)
    }

    var value = 'fp2_' + Array.from(bytes).map(function (byte) {
      return byte.toString(16).padStart(2, '0')
    }).join('')

    window.localStorage.setItem(storageKey, value)
    return value
  } catch (error) {
    return ''
  }
}

function getGuestSecurityFingerprint() {
  try {
    if (window.getSecurityFingerprint && typeof window.getSecurityFingerprint === 'function')
      return window.getSecurityFingerprint() || ''

    if (!window.__securityFingerprint)
      window.__securityFingerprint = createGuestSecurityDeviceId()

    return window.__securityFingerprint || ''
  } catch (error) {
    return ''
  }
}

$.wait = (ms) => {
  var defer = $.Deferred()
  setTimeout(() => defer.resolve(), ms)
  return defer
}

$('document').ready(function(){
  const listUri       = ['https://ugeen.live/api']
  const baseUri       = listUri[Math.floor(Math.random() * listUri.length)]
  const apiVersion    = 'v1'
  const httpTimeout   = 10000
  
  var SOCKET;
  var token;
  var iptvHost;
  var iptvPort;

  var guestLoadingModal = null;

  function guestEscapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;')
  }

  function guestBuildRow(icon, label, value, canCopy) {
    var safeValue = guestEscapeHtml(value)
    var copyButton = canCopy ? `<button type="button" class="ugeen-guest-copy js-guest-copy" data-copy="${safeValue}"><i class="far fa-copy"></i><span>نسخ</span></button>` : ''
    return `
      <div class="ugeen-guest-row">
        <div class="ugeen-guest-icon"><i class="${icon}"></i></div>
        <div class="ugeen-guest-label">${label}</div>
        <div class="ugeen-guest-value">${safeValue}</div>
        ${copyButton}
      </div>`
  }

  function guestBuildLoadingMessage() {
    return `
      <div class="ugeen-guest-loading-card">
        <div class="ugeen-guest-loader-ring"><span></span></div>
        <h3>جاري التحقق من الكود</h3>
        <p>يرجى الانتظار قليلاً...</p>
      </div>`
  }

  function guestShowLoading() {
    guestLoadingModal = bootbox.dialog({
      title: 'جاري التحقق',
      message: guestBuildLoadingMessage(),
      closeButton: false,
      centerVertical: true,
      className: 'ugeen-guest-modal ugeen-guest-loading-modal'
    })
    return Date.now()
  }

  function guestHideLoading(callback) {
    if (guestLoadingModal) {
      guestLoadingModal.one('hidden.bs.modal', function(){
        guestLoadingModal = null
        if (typeof callback === 'function') callback()
      })
      guestLoadingModal.modal('hide')
      return
    }
    if (typeof callback === 'function') callback()
  }

  function guestAfterMinimumDelay(startedAt, callback) {
    var remaining = Math.max(2000 - (Date.now() - startedAt), 0)
    setTimeout(function(){ guestHideLoading(callback) }, remaining)
  }

  function guestCopyToClipboard(text, button) {
    function done() {
      var $button = $(button)
      var oldHtml = $button.html()
      $button.addClass('copied').html('<i class="fas fa-check"></i><span>تم النسخ</span>')
      setTimeout(function(){ $button.removeClass('copied').html(oldHtml) }, 1200)
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function(){})
      return
    }

    var input = document.createElement('textarea')
    input.value = text
    input.style.position = 'fixed'
    input.style.opacity = '0'
    document.body.appendChild(input)
    input.focus()
    input.select()
    try { document.execCommand('copy'); done() } catch (e) {}
    document.body.removeChild(input)
  }

  $(document).on('click', '.js-guest-copy', function(){
    guestCopyToClipboard($(this).attr('data-copy') || '', this)
  })

  function guestShowSuccess(result) {
    var userSafe = encodeURIComponent(result.subscription.user)
    var passSafe = encodeURIComponent(result.subscription.pass)
    
    // رابط البث المشفر فائق الثبات (بورت 25463)
    var m3uSslUrl = `https://ugeen.live:25463/get.php?username=${userSafe}&password=${passSafe}&type=m3u`
    
    // رابط البث القياسي العادي (بورت 8080)
    var m3uStdUrl = `https://ugeen.live/get_8080.php?username=${userSafe}&password=${passSafe}&type=m3u`

    var expireFormatted = moment(result.subscription.expire).format('DD MMMM YYYY - HH:mm:ss')

    bootbox.alert({
      title: 'اشتراك المشاهدة المجاني للزائر',
      message: `
        <div class="ugeen-guest-success-head">
          <div class="ugeen-guest-success-icon"><i class="fas fa-check"></i></div>
          <h3>تم تفعيل الكود بنجاح</h3>
          <p>اختر نوع البث المناسب لجهازك (مشفر أو عادي) مع بيانات إكستريم والتحميل.</p>
        </div>

        <!-- أزرار التبديل الفخمة والمريحة -->
        <div class="guest-tabs-control">
          <button type="button" class="guest-tab-btn active js-guest-tab-btn" data-target="#tab-guest-ssl">
            <i class="fas fa-shield-alt"></i>
            <span>إكستريم المشفر (25463)</span>
            <small class="tab-pill-badge pill-ssl">فائق الثبات</small>
          </button>
          <button type="button" class="guest-tab-btn js-guest-tab-btn" data-target="#tab-guest-std">
            <i class="fas fa-tv"></i>
            <span>إكستريم القياسي (8080)</span>
            <small class="tab-pill-badge pill-std">عادي</small>
          </button>
        </div>

        <div class="guest-tabs-content">
          
          <!-- التبويب الأول: البث المشفر فائق الثبات -->
          <div class="guest-tab-pane active" id="tab-guest-ssl">
            <div class="guest-pane-header">
              <span class="guest-pane-badge badge-ssl">🛡️ مانع للتقطيع والخنق (الشاشات الذكية والرسيفرات أثناء المباريات)</span>
            </div>

            <div class="ugeen-guest-credentials">
              ${guestBuildRow('fas fa-globe', 'Host المشفر', 'https://ugeen.live', true)}
              ${guestBuildRow('fas fa-shield-alt', 'Port المشفر', '25463', true)}
              ${guestBuildRow('far fa-user', 'Username', result.subscription.user, true)}
              ${guestBuildRow('fas fa-lock', 'Password', result.subscription.pass, true)}
              
              <div class="ugeen-guest-row ugeen-guest-download-row">
                <div class="ugeen-guest-icon" style="background: rgba(16, 185, 129, 0.2); color: #34d399;"><i class="fas fa-file-download"></i></div>
                <div class="ugeen-guest-label">ملف القنوات</div>
                <div class="ugeen-guest-value" style="display:flex; justify-content:flex-end;">
                  <a class="ugeen-guest-m3u" href="${m3uSslUrl}" target="_blank" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: #ffffff !important; padding: 8px 18px; border-radius: 10px; text-decoration: none !important; font-weight: 800; display: inline-flex; align-items: center; gap: 8px;">
                    <i class="fas fa-shield-alt"></i> تحميل M3U المشفر
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- التبويب الثاني: البث القياسي العادي بورت 8080 -->
          <div class="guest-tab-pane" id="tab-guest-std">
            <div class="guest-pane-header">
              <span class="guest-pane-badge badge-std">⚡ بث مباشر تقليدي عادي (للأجهزة والتطبيقات الكلاسيكية)</span>
            </div>

            <div class="ugeen-guest-credentials">
              ${guestBuildRow('fas fa-globe', 'Host العادي', 'http://ugeen.live', true)}
              ${guestBuildRow('fas fa-server', 'Port العادي', '8080', true)}
              ${guestBuildRow('far fa-user', 'Username', result.subscription.user, true)}
              ${guestBuildRow('fas fa-lock', 'Password', result.subscription.pass, true)}
              
              <div class="ugeen-guest-row ugeen-guest-download-row">
                <div class="ugeen-guest-icon" style="background: rgba(59, 130, 246, 0.2); color: #60a5fa;"><i class="fas fa-file-download"></i></div>
                <div class="ugeen-guest-label">ملف القنوات</div>
                <div class="ugeen-guest-value" style="display:flex; justify-content:flex-end;">
                  <a class="ugeen-guest-m3u" href="${m3uStdUrl}" target="_blank" style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: #ffffff !important; padding: 8px 18px; border-radius: 10px; text-decoration: none !important; font-weight: 800; display: inline-flex; align-items: center; gap: 8px;">
                    <i class="fas fa-download"></i> تحميل M3U القياسي (8080)
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- شريط انتهاء الصلاحية الموحد -->
          <div class="guest-expire-bar-v3">
            <i class="far fa-calendar-alt"></i>
            <span>تاريخ انتهاء الصلاحية:</span>
            <strong>${expireFormatted}</strong>
          </div>

        </div>`,
      size: 'medium',
      centerVertical: true,
      className: 'ugeen-guest-modal ugeen-guest-success-modal ugeen-guest-v3-modal',
      buttons: {
        ok: {
          label: '<i class="far fa-check-circle"></i> تم وحفظ البيانات',
          className: 'ugeen-guest-close-btn'
        }
      }
    })
  }

  // التبديل السلس بين التبويبات الفخمة
  $(document).on('click', '.js-guest-tab-btn', function(){
    $('.js-guest-tab-btn').removeClass('active')
    $(this).addClass('active')
    var target = $(this).data('target')
    $('.guest-tab-pane').removeClass('active')
    $(target).addClass('active')
  })

  function guestShowError(message) {
    bootbox.alert({
      title: 'تنبيه',
      message: `
        <div class="ugeen-guest-error-card">
          <div class="ugeen-guest-error-icon"><i class="fas fa-exclamation"></i></div>
          <h3>${guestEscapeHtml(message || 'الإشتراكات المجانية غير متوفرة مؤقتاً.')}</h3>
          <p>راجع الكود ثم حاول مرة أخرى.</p>
        </div>`,
      size: 'small',
      centerVertical: true,
      className: 'ugeen-guest-modal ugeen-guest-error-modal',
      buttons: {
        ok: {
          label: 'إغلاق',
          className: 'ugeen-guest-error-btn'
        }
      }
    })
  }

  try {
    const HOST = 'wss://ugeen.live'
    SOCKET = io(HOST, {
      cors: {
        origin: '*',
      },
      query: {
        token: null,
      },
      rememberUpgrade: true,
      transports: ['websocket'],
      secure: true,
      rejectUnauthorized: false,
      reconnection: false,
      reconnectionDelay: 5000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 1,
      timeout: 10000,
    })
    SOCKET.on('connect', function (msg) {})
    SOCKET.on('connect_error', function (msg) {})
    SOCKET.on('disconnect', function (msg) {})
  } catch (error) {}

  $.ajax({
    type: 'POST',
    url: `${baseUri}/${apiVersion}/codes`,
    headers: {
      'X-Device-Fingerprint': getGuestSecurityFingerprint() || ''
    },
    timeout: httpTimeout,
    success: function(result) {
      $('.navActionDownload').removeClass('d-none')
      $('.navActionDownload').attr('href', result.code.uri)
      $('.navActionDownload').attr('target', '_blank')
      token = result.code.token

      iptvHost = result.iptv.host
      iptvPort = result.iptv.port

      if(result.bouquets.length)
        $('#select').removeClass('d-none')

      for(let bouquet of result.bouquets)
        if(bouquet.users_groupe != 1 && bouquet.available)
          $('#select').append(`<option value="${bouquet.id}">${bouquet.title}</option>`)
    },
    error: function(err) {
      $('.navActionDownload').removeClass('d-none');
      $('.navActionDownload').attr('href', 'javascript:void(0)');
      $('.navActionDownload').click(function(e) {
        e.preventDefault();
        var msg = 'عفواً، لقد استهلكت الحد المسموح لك.';
        if(err.responseJSON && err.responseJSON.message) {
          msg = err.responseJSON.message;
        }
        guestShowError(msg);
      });
    }
  })

  $('#submit_code').submit(function(event) {
    event.preventDefault()
    
    var code = $('#code').val()
    var bouquetId = $('#select').val()
    const recaptcha = $('#recaptcha').val()

    $('#snd').prop('disabled', true)
    $('#snd').html("<i class='fas fa-sync fa-spin'></i>")

    var guestLoadingStartedAt = guestShowLoading()

    $.ajax({
      type: 'POST',
      url: `${baseUri}/${apiVersion}/subscriptions/guests`,
      headers: {
        'Host': baseUri,
        'Accept': 'application/json',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive',
        'X-Device-Fingerprint': getGuestSecurityFingerprint() || '',
      },
      timeout: httpTimeout,
      data: {
        code, 
        token, 
        bouquetId,
        recaptcha
      },
      success: (result) => {
        guestAfterMinimumDelay(guestLoadingStartedAt, function(){
          guestShowSuccess(result)
          $('#submit_code').remove()
        })
      },
      error: (err) => {
        var message = err.responseJSON ? err.responseJSON.message : 'الإشتراكات المجانية غير متوفرة مؤقتاً.'
        guestAfterMinimumDelay(guestLoadingStartedAt, function(){
          guestShowError(message)
          $('#snd').prop('disabled', false)
          $('#snd').html("تفــعيل <i class='flaticon-left'></i>") 
          grecaptcha.reset()
        })
      }
    })
  })
})
