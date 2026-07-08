(function () {
  var list = document.getElementById('questions-list');
  var template = document.getElementById('question-template');
  var addBtn = document.getElementById('add-question-btn');
  var summaryList = document.getElementById('question-summary');
  var totalCount = document.getElementById('total-question-count');
  var totalPoints = document.getElementById('total-points');
  var startIndex = 11;

  if (!list || !template) return;

  function getBlocks() {
    return list.querySelectorAll('.question-block');
  }

  function renumber() {
    var blocks = getBlocks();
    blocks.forEach(function (block, i) {
      var num = startIndex + i;
      block.setAttribute('data-index', i);
      var title = block.querySelector('.question-block-num');
      if (title) title.textContent = 'Question #' + num;

      var mcqRadios = block.querySelectorAll('.q-mcq-body input[type="radio"]');
      mcqRadios.forEach(function (radio) {
        radio.setAttribute('name', 'correct-' + i);
      });

      var tfRadios = block.querySelectorAll('.q-tf-body input[type="radio"]');
      tfRadios.forEach(function (radio) {
        radio.setAttribute('name', 'tf-' + i);
      });

      var removeBtn = block.querySelector('.question-remove-btn');
      if (removeBtn) removeBtn.style.display = blocks.length > 1 ? '' : 'none';
    });

    updateSummary();
    if (totalCount) totalCount.textContent = (10 + blocks.length);
  }

  function updateSummary() {
    if (!summaryList) return;
    var blocks = getBlocks();
    var html = '';
    var points = 0;

    blocks.forEach(function (block, i) {
      var type = block.getAttribute('data-type') || 'mcq';
      var typeLabel = type === 'tf' ? 'T/F' : 'MCQ';
      var activeBody = type === 'tf' ? block.querySelector('.q-tf-body') : block.querySelector('.q-mcq-body');
      var pts = parseInt(activeBody?.querySelector('.q-points')?.value || '0', 10);
      points += pts;
      var text = activeBody?.querySelector('.q-text')?.value || '(empty)';
      if (text.length > 40) text = text.substring(0, 40) + '...';
      html += '<div class="question-summary-item"><span>Q' + (startIndex + i) + ' · ' + typeLabel + '</span><strong>' + pts + ' pt</strong></div>';
    });

    summaryList.innerHTML = html || '<p class="text-sm text-muted">Belum ada pertanyaan</p>';
    if (totalPoints) totalPoints.textContent = (18 + points) + ' pts';
  }

  function bindBlock(block) {
    var tabs = block.querySelectorAll('.quiz-type-tab');
    var mcqBody = block.querySelector('.q-mcq-body');
    var tfBody = block.querySelector('.q-tf-body');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        var type = tab.getAttribute('data-type');
        block.setAttribute('data-type', type);
        if (mcqBody) mcqBody.style.display = type === 'mcq' ? 'block' : 'none';
        if (tfBody) tfBody.style.display = type === 'tf' ? 'block' : 'none';
        updateSummary();
      });
    });

    block.querySelectorAll('.q-text, .q-points').forEach(function (el) {
      el.addEventListener('input', updateSummary);
    });

    var removeBtn = block.querySelector('.question-remove-btn');
    if (removeBtn) {
      removeBtn.addEventListener('click', function () {
        if (getBlocks().length <= 1) return;
        block.remove();
        renumber();
      });
    }

    var addOptionBtn = block.querySelector('.add-option-btn');
    if (addOptionBtn) {
      addOptionBtn.addEventListener('click', function () {
        var optionsWrap = block.querySelector('.q-options');
        var idx = block.getAttribute('data-index');
        var row = document.createElement('div');
        row.className = 'quiz-option-input';
        row.innerHTML = '<input type="radio" name="correct-' + idx + '">' +
          '<input type="text" class="input" placeholder="Opsi jawaban...">' +
          '<button type="button" class="btn btn-ghost btn-sm remove-option-btn" title="Remove">✕</button>';
        optionsWrap.appendChild(row);
        row.querySelector('.remove-option-btn').addEventListener('click', function () {
          if (optionsWrap.querySelectorAll('.quiz-option-input').length > 2) row.remove();
        });
      });
    }

    block.querySelectorAll('.remove-option-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var wrap = block.querySelector('.q-options');
        if (wrap.querySelectorAll('.quiz-option-input').length > 2) {
          btn.closest('.quiz-option-input').remove();
        }
      });
    });
  }

  function addQuestion(type) {
    var clone = template.content.cloneNode(true);
    var block = clone.querySelector('.question-block');
    list.appendChild(clone);
    block = list.lastElementChild;

    if (type === 'tf') {
      block.setAttribute('data-type', 'tf');
      block.querySelectorAll('.quiz-type-tab').forEach(function (t) {
        t.classList.toggle('active', t.getAttribute('data-type') === 'tf');
      });
      block.querySelector('.q-mcq-body').style.display = 'none';
      block.querySelector('.q-tf-body').style.display = 'block';
    }

    bindBlock(block);
    renumber();
    block.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  getBlocks().forEach(bindBlock);
  renumber();

  if (addBtn) {
    addBtn.addEventListener('click', function () {
      addQuestion('mcq');
    });
  }
})();
