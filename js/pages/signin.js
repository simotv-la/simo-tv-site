$('document').ready(function () {
  $('.toggle').click(event => {
    event.preventDefault()

    $('.toggle-slide').toggleClass('toggle-slide-right')
    $('.auth-overlay').toggleClass('d-none')
  })
  $('.auth-overlay').click(event => {
    event.preventDefault()

    $('.toggle-slide').addClass('toggle-slide-right')
    $('.auth-overlay').addClass('d-none')
  })

  $('.passcode-switch').click(event => {
    event.preventDefault()
    
    const target = $('.passcode-switch').data("target")
    $('.passcode-icon').toggleClass('ni-eye ni-eye-off')
    
    $(`#${target}`).attr('type') == 'text' ? $(`#${target}`).attr("type", "password") : $(`#${target}`).attr("type", "text")
  })

  $('#signin').submit(event => {
    event.preventDefault()

    $('.alert-danger').addClass('d-none')
    $('.error-message').text('')

    const email = $('#email').val()
    const password = $('#password').val()
    const recaptcha = $('#recaptcha').val()

    $('.btn-signin').prop('disabled', true)
    $('.btn-signin').html(`<em class="icon ni ni-loader spin"></em>`)

    $.wait(750).then(() => {
      $.ajax({
        type: 'POST',
        url: `${baseUri}/auth/login`,
        headers: {
          'Authorization': `Bearer ${jsonwebToken}`,
          'Host': baseUri,
          'Accept': 'application/json',
          'Accept-Encoding': 'gzip, deflate, br',
          'Connection': 'keep-alive',
        },
        timeout: httpTimeout,
        data: {
          email,
          password,
          recaptcha
        },
        success: (response) => {
          localStorage.jsonwebToken = response.access.token
          localStorage.authExpire   = response.access.expire
          localStorage.email        = response.user.email
          localStorage.username     = response.user.username
          localStorage.status       = response.user.status

          localStorage.removeItem('downloadUri')
          localStorage.removeItem('downloadToken')
          localStorage.removeItem('downloadExp')
          $.post(
            {
              url: `./cookie.php`,
              timeout: httpTimeout,
              data: {token: response.access.token}
            },
            response => {
              $('.btn-signin').remove()

              window.location.href = './dashboard.html'
            })
            .fail(err => {
              //..
            })
        },
        error: (jqXHR, textStatus, errorThrown ) => {
          $('.alert-danger').removeClass('d-none')
          $('.error-message').text(jqXHR.responseJSON ? jqXHR.responseJSON.message : 'تسجيل الدخول غير متوفر حالياً.')
          $('.btn-signin').prop('disabled', false)
          $('.btn-signin').html(`دخول`)
          grecaptcha.reset()
        }
      })//$.post
    }) //$.wait
  })
})