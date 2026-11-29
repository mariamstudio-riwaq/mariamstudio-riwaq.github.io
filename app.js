(function () {
  'use strict';
  var CFG = window.RIWAQ || {};
  var API = (CFG.SUPABASE_URL || '').replace(/\/$/, '');
  var KEY = CFG.SUPABASE_ANON_KEY || '';
  var KINDS = [['lectures', 'المحاضرات'], ['summaries', 'الملخصات'], ['exams', 'الامتحانات']];

  // Hierarchy from Riwaq study-system tables (Nov 29): stage > (track, advanced only) > level > subject > (madhhab, for fiqh madhhabi only).
  var MADH = ['حنفي', 'شافعي', 'مالكي'];
  var LV = ['', 'المستوى الأول', 'المستوى الثاني', 'المستوى الثالث', 'المستوى الرابع'];
  var DATA = [{"id": "s1", "name": "المرحلة التمهيدية", "levels": {"1": ["القرآن الكريم والتجويد", "العقيدة", "التفسير", "الحديث", "الفقه المذهبي", "النحو"], "2": ["علوم القرآن", "مصطلح الحديث", "السيرة النبوية", "العقيدة والتصوف", "أصول الفقه", "الصرف", "تاريخ التشريع"]}}, {"id": "s2", "name": "المرحلة المتوسطة", "levels": {"1": ["القرآن الكريم والتجويد", "العقيدة", "التفسير", "الحديث", "الفقه المذهبي", "الأدب والنصوص"], "2": ["علوم القرآن", "أصول الفقه", "الفرق الإسلامية", "التصوف والأخلاق", "مناهج البحث", "البلاغة", "القضايا المعاصرة"]}}, {"id": "s3", "name": "المرحلة التخصصية", "tracks": [{"id": "aq", "name": "العقيدة", "levels": {"1": ["القرآن الكريم والتجويد", "التوحيد", "الفرق الإسلامية", "المنطق", "علوم القرآن", "النحو والصرف", "الملل والنحل"], "2": ["التوحيد", "الفرق الإسلامية", "المنطق", "التصوف والأخلاق", "الفلسفة", "الملل والنحل", "السيرة النبوية"], "3": ["التوحيد", "التيارات الفكرية المعاصرة", "منهجية الرد على الشبهات", "المنطق", "الملل والنحل", "التفسير", "البلاغة"], "4": ["التوحيد", "التيارات الفكرية المعاصرة", "منهجية التفكير النقدي (مغالطات منطقية)", "المنطق", "الملل والنحل", "الحديث التحليلي", "الفقه"]}}, {"id": "tf", "name": "التفسير والحديث", "levels": {"1": ["القرآن الكريم والتجويد", "التفسير التحليلي", "التفسير الموضوعي", "علوم القرآن", "مناهج المفسرين", "الحديث التحليلي", "العقيدة", "التصوف والأخلاق"], "2": ["التفسير التحليلي", "التفسير الموضوعي", "مناهج المفسرين", "علوم القرآن", "شبهات حول القرآن الكريم", "الحديث التحليلي", "المنطق", "البلاغة"], "3": ["التفسير التحليلي", "الحديث التحليلي", "مناهج المحدثين", "علوم الحديث", "الدفاع عن السنة النبوية", "الجرح والتعديل", "التخريج", "السيرة النبوية"], "4": ["التفسير التحليلي", "الحديث التحليلي", "علوم الحديث وضوابط فهمه", "الدفاع عن السنة النبوية", "مناهج المحدثين", "الجرح والتعديل", "دراسة الأسانيد", "الفقه", "النحو"]}}, {"id": "fq", "name": "الفقه وأصوله", "levels": {"1": ["القرآن الكريم والتجويد", "الفقه المذهبي", "فقه مقارن", "آيات الأحكام", "أحاديث الأحكام", "أصول فقه", "قواعد فقهية", "قضايا فقهية معاصرة", "العقيدة"], "2": ["الفقه المذهبي", "فقه مقارن", "آيات أحكام", "أحاديث الأحكام", "أصول فقه", "مقاصد الشريعة الإسلامية", "آداب المفتي والمستفتي", "قضايا فقهية معاصرة", "التصوف والأخلاق"], "3": ["الفقه المذهبي", "فقه مقارن", "آيات الأحكام", "أحاديث الأحكام", "أصول الفقه", "مناهج البحث الفقهي", "قضايا فقهية معاصرة", "أحوال شخصية", "منطق", "علم اجتماع"], "4": ["الفقه المذهبي", "فقه مقارن", "آيات الأحكام", "أحاديث الأحكام", "أثر القواعد الأصولية", "الميراث", "قضايا فقهية معاصرة", "نحو", "السيرة النبوية"]}}, {"id": "ar", "name": "اللغة العربية", "levels": {"1": ["القرآن الكريم", "النحو", "الصرف", "تطبيقات إعرابية من الكتاب والسنة", "الأدب العربي وتاريخه", "العقيدة", "التفسير"], "2": ["النحو", "الصرف", "تطبيقات إعرابية من الكتاب والسنة", "الأدب", "البلاغة", "أصول لغة", "مناهج البحث اللغوي"], "3": ["النحو", "الصرف", "تطبيقات إعرابية من الكتاب والسنة", "البلاغة", "عَروض", "التصوف والأخلاق"], "4": ["النحو", "الصرف", "تطبيقات إعرابية من الكتاب والسنة", "بلاغة القرآن والسنة", "السيرة النبوية", "المنطق", "فقه"]}}]}];
  var stageNote = { s3: 'اختاري التخصص الأول، وبعده المستوى.' };
  var sid = function (t) { var h = 5381; for (var k = 0; k < t.length; k++) h = ((h << 5) + h + t.charCodeAt(k)) >>> 0; return h.toString(36); };
  var mkSubjects = function (pid, list) { var seen = {}; return list.map(function (name, i) { var id = pid + '-' + sid(name); if (seen[id]) id += '-' + i; seen[id] = 1; var n = { id: id, name: name, subject: true }; if (name === 'الفقه المذهبي') n.children = MADH.map(function (m, j) { return { id: id + '-m' + j, name: m, subject: true }; }); return n; }); };
  var mkLevels = function (pid, levels) { return Object.keys(levels).map(function (k) { return { id: pid + '-l' + k, name: LV[+k], children: mkSubjects(pid + '-l' + k, levels[k]) }; }); };
  var stages = DATA.map(function (s) {
    var o = { id: s.id, name: s.name };
    o.children = s.tracks ? s.tracks.map(function (t) { return { id: s.id + '-' + t.id, name: t.name, children: mkLevels(s.id + '-' + t.id, t.levels) }; }) : mkLevels(s.id, s.levels);
    return o;
  });
  var all = [], byId = {};
  stages.forEach(function (s) { (function walk(n, p) { n.parent = p; all.push(n); byId[n.id] = n; (n.children || []).forEach(function (c) { walk(c, n); }); })(s, null); });
 var legacy = {};
 legacy['s1-l1-s3'] = byId['s1-l1-1nka5hd']; // only the one link already sent (Hadith); other old position ids are ambiguous across earlier trees, so they are not mapped // old position-based ids, kept so earlier links still open
  var crumb = function (n) { var o = []; for (var p = n.parent; p; p = p.parent) o.push(p.name); return o.join(' · '); };
  var searchable = all.filter(function (n) { return n.subject; });

  function h(tag, attrs) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v); else if (v !== false && v != null) e.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) { var c = arguments[i]; if (c == null) continue; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); }
    return e;
  }

  // ---- data (Supabase REST; readers need no account) ----
  var session = null;
  try { session = JSON.parse(localStorage.getItem('riwaq.session') || 'null'); } catch (e) {}
  function saveSession(s) { session = s; try { if (s) localStorage.setItem('riwaq.session', JSON.stringify(s)); else localStorage.removeItem('riwaq.session'); } catch (e) {} }
  function enabled() { return !!(API && KEY); }
  function hdr(auth) { var x = { apikey: KEY, 'Content-Type': 'application/json' }; x.Authorization = 'Bearer ' + (auth && session ? session.access_token : KEY); return x; }
  function refresh() {
    if (!session || !session.refresh_token) return Promise.reject(new Error('no session'));
    return fetch(API + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: session.refresh_token }) })
      .then(function (r) { if (!r.ok) throw new Error('expired'); return r.json(); }).then(function (j) { saveSession(j); });
  }
  function call(path, opts, auth) {
    opts = opts || {}; opts.headers = Object.assign(hdr(auth), opts.headers || {});
    return fetch(API + path, opts).then(function (r) {
      if (r.status === 401 && auth && session) return refresh().then(function () { opts.headers = Object.assign(opts.headers, hdr(true)); return fetch(API + path, opts); });
      return r;
    });
  }
  var cache = {};
  function loadItems(subjectId, kind) {
    if (!enabled()) return Promise.resolve([]);
    return call('/rest/v1/materials?subject_id=eq.' + encodeURIComponent(subjectId) + '&kind=eq.' + kind + '&select=id,title,detail,url,created_at&order=created_at.asc', {}, false)
      .then(function (r) { if (!r.ok) throw new Error('load'); return r.json(); });
  }
  function isOwner() { return !!(session && session.access_token); }

  // ---- views ----
  var app = document.getElementById('app');
  function shell(children) {
    var cur = location.hash || '#/';
    var tab = function (href, label, on) { return h('a', { class: 'tab' + (on ? ' active' : ''), href: href }, label); };
    return [
      h('div', { class: 'appbar', style: 'background-image:url(banner.jpg)' }, h('div', { class: 'shade' }), h('div', { class: 'appbar-text' }, h('span', { class: 'appbar-name', text: 'سَند' }), h('span', { class: 'appbar-sub', text: 'مكتبة دراسية لطلاب رواق الأزهر' }))),
      h('nav', { class: 'tabbar', 'aria-label': 'التنقل' }, tab('#/', 'الرئيسية', cur === '#/' || cur === ''), tab('#/n/s1', 'المراحل', cur.indexOf('#/n/') === 0), tab('#/about', 'عن المكتبة', cur === '#/about')),
      h.apply(null, ['div', { class: 'body', style: 'display:flex;flex-direction:column;gap:12px' }].concat(children))
    ];
  }
  function render(children) { app.replaceChildren.apply(app, shell(children)); window.scrollTo(0, 0); }
  function back(n) { var p = n.parent; return h('div', null, h('a', { class: 'back', href: p ? '#/n/' + p.id : '#/' }, '› ', p ? p.name : 'الرئيسية')); }
  function linkRows(items) { return h.apply(null, ['div', null].concat(items.map(function (i) { return h(i.href ? 'a' : 'div', i.href ? { class: 'row', href: i.href } : { class: 'row' }, h('span', null, h('span', { class: 'row-name', text: i.name }), i.detail ? h('span', { class: 'row-detail', text: i.detail }) : null), i.href ? h('span', { class: 'chev', text: '‹' }) : null); }))); }

  function home() {
    var results = h('div'); var input = h('input', { class: 'search', type: 'search', placeholder: 'ابحث عن مادة', 'aria-label': 'ابحث عن مادة' });
    input.addEventListener('input', function () {
      var q = input.value.trim(); results.replaceChildren();
      if (!q) return;
      var r = searchable.filter(function (n) { return n.name.indexOf(q) >= 0; });
      results.appendChild(r.length ? linkRows(r.map(function (n) { return { name: n.name, href: '#/n/' + n.id, detail: crumb(n) }; })) : h('p', { class: 'empty', text: 'مفيش مادة بالاسم ده.' }));
    });
    render([h('label', { class: 'label' }, 'ابحث عن مادة'), input, results,
      h.apply(null, ['div', { class: 'stages' }].concat(stages.map(function (s) { return h('a', { class: 'stage', href: '#/n/' + s.id }, h('img', { class: 'stage-edge', src: 'edge.jpg', alt: '' }), h('span', { class: 'stage-name', text: s.name }), h('span', { class: 'stage-desc', text: s.children.map(function (l) { return l.name; }).join(s.id === 's3' ? ' · ' : ' و') })); }))),
      h('p', { class: 'note', text: 'نسخة قيد الإعداد، والمحتوى هيتضاف تباعًا. مبادرة مستقلة مش تابعة للأزهر.' })]);
  }

  function about() {
    var kids = [h('h1', { text: 'عن المكتبة' }), h('p', { class: 'fact', text: 'الفكرة وحدودها باختصار.' }),
      h('p', { text: '«سَند» مكتبة دراسية لطلاب رواق الأزهر، من إعداد مريم رضا، هدفها تجميع محاضرات رواق الأزهر للعلوم الشرعية والعربية في مكان واحد منظم: متقسمة بالمراحل والمستويات، ومع كل مادة ملخصات الدروس وامتحانات السنين اللي فاتت، عشان أي طالب يرجعلها في أي وقت وبضغطة زر.' }),
      h('p', { text: 'المكتبة مبادرة مستقلة لتنظيم المحتوى المنشور، مش تطبيق رسمي ولا تابعة للأزهر الشريف أو إدارة رواق الأزهر. المواد هتتضاف من مصادرها المنشورة بعد مراجعة شروط إعادة المشاركة، مع نسبة كل مادة لمصدرها.' }),
      h('div', null, h('a', { class: 'btn', href: 'https://files.instinct.com/avhv1a8x6fiy?via=wa', target: '_blank', rel: 'noopener noreferrer', style: 'display:inline-block;text-decoration:none;line-height:28px;margin:6px 0 14px' }, 'تعرّف على مريم رضا')),
      h('div', null, h('a', { class: 'back', href: '#/' }, '› الرئيسية')),
      h('div', null, h('a', { class: 'row-detail', href: '#/admin' }, isOwner() ? 'دخول المشرفة (مسجّلة)' : 'دخول المشرفة'))];
    render(kids);
  }

  function admin() {
    var msg = h('p', { class: 'err' });
    if (isOwner()) {
      render([h('h1', { text: 'المشرفة' }), h('p', { class: 'ok', text: 'مسجّلة الدخول. افتحي أي مادة وأضيفي الروابط من تحت.' }),
        h('button', { class: 'btn ghost', type: 'button', onclick: function () { saveSession(null); location.hash = '#/'; } }, 'تسجيل الخروج'), h('div', null, h('a', { class: 'back', href: '#/' }, '› الرئيسية'))]);
      return;
    }
    var email = h('input', { type: 'email', autocomplete: 'username', placeholder: 'الإيميل', 'aria-label': 'الإيميل', dir: 'ltr' });
    var pass = h('input', { type: 'password', autocomplete: 'current-password', placeholder: 'كلمة السر', 'aria-label': 'كلمة السر', dir: 'ltr' });
    var go = function () {
      msg.textContent = '';
      if (!enabled()) { msg.textContent = 'الخدمة لسه مش متوصلة.'; return; }
      fetch(API + '/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email.value.trim(), password: pass.value }) })
        .then(function (r) { if (!r.ok) throw new Error('bad'); return r.json(); })
        .then(function (j) { saveSession(j); pass.value = ''; location.hash = '#/'; route(); })
        .catch(function () { msg.textContent = 'الإيميل أو كلمة السر غلط.'; });
    };
    pass.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    render([h('h1', { text: 'دخول المشرفة' }), h('p', { class: 'fact', text: 'الإضافة والتعديل لصاحبة المكتبة فقط. القراءة من غير حساب.' }),
      h('div', { class: 'card' }, email, pass, h('button', { class: 'btn', type: 'button', onclick: go }, 'دخول'), msg), h('div', null, h('a', { class: 'back', href: '#/' }, '› الرئيسية'))]);
  }

  function safeUrl(u) { try { var x = new URL(u); return x.protocol === 'https:' ? x.href : null; } catch (e) { return null; } }

  function leaf(n) {
    var kind = 'lectures';
    var box = h('div'); var chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'نوع المحتوى' });
    function drawChips() { chips.replaceChildren.apply(chips, KINDS.map(function (k) { return h('button', { class: 'chip' + (k[0] === kind ? ' on' : ''), type: 'button', onclick: function () { kind = k[0]; drawChips(); load(); } }, k[1]); })); }
    function load() {
      box.replaceChildren(h('p', { class: 'empty', text: 'بحمّل…' }));
      var mine = kind;
      loadItems(n.id, kind).then(function (items) {
        if (mine !== kind) return;
        cache[n.id + ':' + kind] = items;
        box.replaceChildren();
        if (!items.length) box.appendChild(h('p', { class: 'empty', text: 'لسه مفيش محتوى هنا. بيتضاف تباعًا من مصادره.' }));
        items.forEach(function (it) {
          var u = safeUrl(it.url);
          var el = h(u ? 'a' : 'div', u ? { class: 'item', href: u, target: '_blank', rel: 'noopener noreferrer' } : { class: 'item' }, h('b', { text: it.title }), it.detail ? h('span', { class: 'row-detail', text: it.detail }) : null, u && !/\.pdf($|\?)/i.test(u) ? h('small', { text: u }) : null);
          if (isOwner()) {
            var wrap = h('div', null, el, h('div', { class: 'owner-row' },
              h('button', { class: 'btn ghost small', type: 'button', onclick: function () {
                if (!confirm('حذف «' + it.title + '»؟')) return;
                call('/rest/v1/materials?id=eq.' + encodeURIComponent(it.id), { method: 'DELETE' }, true).then(function (r) { if (!r.ok) throw 0; load(); }).catch(function () { alert('ماتحذفش، جرّبي تاني.'); });
              } }, 'حذف')));
            box.appendChild(wrap);
          } else box.appendChild(el);
        });
        if (isOwner()) box.appendChild(addForm());
      }).catch(function () {
        if (mine !== kind) return;
        var c = cache[n.id + ':' + kind];
        box.replaceChildren(h('p', { class: 'err', text: c ? 'مفيش اتصال. ده آخر محتوى اتحمّل.' : 'تعذّر تحميل المحتوى. تأكدي من الإنترنت وجرّبي تاني.' }));
      });
    }
    function addForm() {
      var t = h('input', { placeholder: 'العنوان', 'aria-label': 'العنوان' });
      var d = h('input', { placeholder: 'سطر توضيحي (اختياري)', 'aria-label': 'سطر توضيحي' });
      var u = h('input', { placeholder: 'الرابط (https://...)', 'aria-label': 'الرابط', dir: 'ltr', type: 'url' });
      var m = h('p', { class: 'err' });
      return h('div', { class: 'card' }, h('b', { text: 'إضافة جديدة' }), t, d, u, m, h('button', { class: 'btn', type: 'button', onclick: function () {
        m.textContent = '';
        var url = safeUrl(u.value.trim());
        if (!t.value.trim()) { m.textContent = 'اكتبي العنوان.'; return; }
        if (!url) { m.textContent = 'الرابط لازم يبدأ بـ https://'; return; }
        call('/rest/v1/materials', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ subject_id: n.id, kind: kind, title: t.value.trim(), detail: d.value.trim() || null, url: url }) }, true)
          .then(function (r) { if (!r.ok) throw 0; load(); }).catch(function () { m.textContent = 'ماتضافتش. سجّلي الدخول تاني وجرّبي.'; });
      } }, 'إضافة'));
    }
    drawChips(); load();
    render([h('h1', { text: n.name }), h('p', { class: 'fact', text: crumb(n) }), h('div', { class: 'label', text: 'نوع المحتوى' }), chips, box, back(n)]);
  }

  function node(n) {
    if (!n) return home();
    if (n.children) {
      var kids = [h('h1', { text: n.name })]; var c = crumb(n); if (c) kids.push(h('p', { class: 'fact', text: c }));
      if (stageNote[n.id]) kids.push(h('p', { class: 'note', text: stageNote[n.id] }));
      var rows = n.children.map(function (x) { return { name: x.name, href: '#/n/' + x.id }; });
      if (/-l\d$/.test(n.id)) rows.unshift({ name: '\uD83D\uDCDA الكتب المقررة', detail: 'الكتب اللي علينا ندرسها في ' + n.name, href: '#/books/' + n.id });
      kids.push(linkRows(rows)); kids.push(back(n)); render(kids);
    } else leaf(n);
  }

  // Required books per level. Only verified titles go here: { levelId: [{ name: '', detail: '' }] }
  var BOOKS = { 's1-l1': [
    { name: 'البرهان في تجويد القرآن', detail: 'التجويد' },
    { name: 'تحفة الأطفال مع الشرح', detail: 'التجويد' },
    { name: 'تفسير جزء عم للشيخ أحمد شاكر', detail: 'التفسير' },
    { name: 'تيسير فتح المبدي', detail: 'الحديث' },
    { name: 'اللباب في شرح الكتاب لعبد الغني الميداني', detail: 'الفقه الحنفي' },
    { name: 'التحفة السنية بشرح المقدمة الآجرومية', detail: 'النحو' },
    { name: 'دروس التصريف', detail: 'الصرف، محمد محيي الدين عبد الحميد' }
  ] };
  function books(n) {
    if (!n) return home();
    var list = BOOKS[n.id] || [];
    var kids = [h('h1', { text: '\uD83D\uDCDA الكتب المقررة' }), h('p', { class: 'fact', text: crumb(n) ? crumb(n) : n.name })];
    if (list.length) kids.push(linkRows(list.map(function (b) { return { name: b.name, detail: b.detail, href: b.url || null }; })));
    else kids.push(h('p', { class: 'note', text: 'الكتب المقررة للمستوى ده هتتضاف هنا قريبًا.' }));
    kids.push(h('div', null, h('a', { class: 'back', href: '#/n/' + n.id }, '› ', n.name)));
    render(kids);
  }

  function route() {
    var hs = location.hash || '#/';
    if (hs === '#/about') return about();
    if (hs === '#/admin') return admin();
    if (hs.indexOf('#/books/') === 0) return books(byId[hs.slice(8)]);
    if (hs.indexOf('#/n/') === 0) { var want = hs.slice(4), tgt = byId[want] || legacy[want]; if (tgt && !byId[want] && history.replaceState) history.replaceState(null, '', '#/n/' + tgt.id); return node(tgt); }
    home();
  }
  window.addEventListener('hashchange', route);
  route();
  if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
})();
