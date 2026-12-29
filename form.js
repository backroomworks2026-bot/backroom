// 問い合わせフォーム：送信に成功したら thanks.html へ移動する
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');
  var failed = '送信できませんでした。お手数ですが、backroom.works2026@gmail.com までご連絡ください。';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.action.indexOf('FORM_ID') !== -1) {
      status.textContent = 'フォームは準備中です。backroom.works2026@gmail.com までご連絡ください。';
      return;
    }
    button.disabled = true;
    status.textContent = '送信しています…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        try { sessionStorage.setItem('contact_sent', form.elements.email.value.trim() || '1'); } catch (err) {}
        location.href = './thanks.html';
      })
      .catch(function () {
        button.disabled = false;
        status.textContent = failed;
      });
  });
})();
