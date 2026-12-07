/* ============================================================
   اتحاد طلاب مدرسة الأقباط الإعدادية بنين — الأقصر
   قائمة الجوال، وسنة التذييل، وعرض الإعلانات والمسابقات.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- قائمة الجوال ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) setOpen(false);
    });
  }

  /* ---------- سنة التذييل ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- أدوات ---------- */
  // يعيد تاريخًا صحيحًا فقط؛ وأي تاريخ غير موجود فعلًا (مثل 2026-02-31) يعيد null
  function parseDate(value) {
    var parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || '').trim());
    if (!parts) return null;

    var year = Number(parts[1]);
    var month = Number(parts[2]);
    var day = Number(parts[3]);
    var date = new Date(year, month - 1, day);

    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
      return null;
    }
    return date;
  }

  function formatDate(value) {
    var text = String(value || '').trim();
    var date = parseDate(value);
    if (!date) return text;

    try {
      return new Intl.DateTimeFormat('ar-EG', {
        day: 'numeric', month: 'long', year: 'numeric'
      }).format(date);
    } catch (error) {
      return text;
    }
  }

  function newestFirst(a, b) {
    return String(b.date || '').localeCompare(String(a.date || ''));
  }

  function addMeta(article, item) {
    var meta = document.createElement('div');
    meta.className = 'post-meta';

    if (item.date) {
      var time = document.createElement('time');
      // تُضبط خاصية datetime فقط إذا كان التاريخ صحيحًا، وإلا تُترك فارغة
      if (parseDate(item.date)) time.dateTime = String(item.date);
      time.textContent = formatDate(item.date);
      meta.appendChild(time);
    }

    if (item.category) {
      var tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = String(item.category);
      meta.appendChild(tag);
    }

    if (item.status) {
      var status = document.createElement('span');
      status.className = 'tag tag--green';
      status.textContent = String(item.status);
      meta.appendChild(status);
    }

    if (meta.childNodes.length) article.appendChild(meta);
  }

  function addDetails(article, summaryText, bodyText) {
    var details = document.createElement('details');
    var summary = document.createElement('summary');
    summary.textContent = summaryText;
    var body = document.createElement('p');
    body.textContent = String(bodyText);
    details.appendChild(summary);
    details.appendChild(body);
    article.appendChild(details);
  }

  /* ---------- الإعلانات والأخبار ---------- */
  function renderNews() {
    var list = document.getElementById('news-list');
    if (!list) return;

    var empty = document.getElementById('news-empty');
    var items = (window.SITE_NEWS || []).slice().sort(newestFirst);

    if (!items.length) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    items.forEach(function (post) {
      var article = document.createElement('article');
      article.className = 'post';

      addMeta(article, post);

      var title = document.createElement('h3');
      title.textContent = String(post.title || '');
      article.appendChild(title);

      if (post.summary) {
        var summary = document.createElement('p');
        summary.textContent = String(post.summary);
        article.appendChild(summary);
      }

      if (post.body) addDetails(article, 'التفاصيل', post.body);

      list.appendChild(article);
    });
  }

  /* ---------- المسابقات والنتائج ---------- */
  function renderCompetitions() {
    var list = document.getElementById('competitions-list');
    if (!list) return;

    var empty = document.getElementById('competitions-empty');
    var items = (window.SITE_COMPETITIONS || []).slice().sort(newestFirst);

    if (!items.length) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    items.forEach(function (item) {
      var article = document.createElement('article');
      article.className = 'post';

      addMeta(article, item);

      var title = document.createElement('h3');
      title.textContent = String(item.title || '');
      article.appendChild(title);

      if (item.result) {
        var result = document.createElement('p');
        var label = document.createElement('strong');
        label.textContent = 'النتيجة: ';
        result.appendChild(label);
        result.appendChild(document.createTextNode(String(item.result)));
        article.appendChild(result);
      }

      if (item.note) addDetails(article, 'ملاحظات', item.note);

      list.appendChild(article);
    });
  }

  renderNews();
  renderCompetitions();
})();
