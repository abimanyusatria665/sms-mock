(function () {
  function initEditor(wrapper) {
    var toolbar = wrapper.querySelector('.richtext-toolbar');
    var content = wrapper.querySelector('.richtext-content');
    if (!toolbar || !content) return;

    toolbar.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-cmd]');
      if (!btn) return;
      e.preventDefault();

      var cmd = btn.getAttribute('data-cmd');
      var value = btn.getAttribute('data-value') || null;

      content.focus();

      if (cmd === 'createLink') {
        var url = prompt('Masukkan URL:', 'https://');
        if (url) document.execCommand('createLink', false, url);
        return;
      }

      if (cmd === 'formatBlock' && value) {
        document.execCommand(cmd, false, value);
      } else {
        document.execCommand(cmd, false, value);
      }

      btn.classList.toggle('active', document.queryCommandState(cmd));
    });

    content.addEventListener('keyup', function () {
      toolbar.querySelectorAll('[data-cmd]').forEach(function (btn) {
        var cmd = btn.getAttribute('data-cmd');
        try {
          btn.classList.toggle('active', document.queryCommandState(cmd));
        } catch (err) {
          btn.classList.remove('active');
        }
      });
    });
  }

  document.querySelectorAll('.richtext-editor').forEach(initEditor);
})();
