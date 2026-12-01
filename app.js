(function () {
  'use strict';
  var CFG = window.RIWAQ || {};
  var API = (CFG.SUPABASE_URL || '').replace(/\/$/, '');
  var KEY = CFG.SUPABASE_ANON_KEY || '';
  var KINDS = [['lectures', 'المحاضرات'], ['summaries', 'الملخصات'], ['exams', 'الامتحانات']];

  // Hierarchy from Riwaq study-system tables (Nov 29): stage > (track, advanced only) > level > subject > (madhhab, for fiqh madhhabi only).
  var MADH = ['حنفي', 'شافعي', 'مالكي'];
  var LV = ['', 'المستوى الأول', 'المستوى الثاني', 'المستوى الثالث', 'المستوى الرابع'];
  var DATA = [{"id": "s1", "name": "المرحلة التمهيدية", "levels": {"1": ["القرآن الكريم والتجويد", "العقيدة", "التفسير", "الحديث", "الفقه المذهبي", "النحو"], "2": ["علوم القرآن", "مصطلح الحديث", "السيرة النبوية", "العقيدة والتصوف", "أصول الفقه", "الفقه المذهبي", "الصرف", "النحو", "تاريخ التشريع"]}}, {"id": "s2", "name": "المرحلة المتوسطة", "levels": {"1": ["القرآن الكريم والتجويد", "العقيدة", "التفسير", "الحديث", "الفقه المذهبي", "الأدب والنصوص"], "2": ["علوم القرآن", "أصول الفقه", "الفرق الإسلامية", "التصوف والأخلاق", "مناهج البحث", "البلاغة", "القضايا المعاصرة"]}}, {"id": "s3", "name": "المرحلة التخصصية", "tracks": [{"id": "aq", "name": "العقيدة", "levels": {"1": ["القرآن الكريم والتجويد", "التوحيد", "الفرق الإسلامية", "المنطق", "علوم القرآن", "النحو والصرف", "الملل والنحل"], "2": ["التوحيد", "الفرق الإسلامية", "المنطق", "التصوف والأخلاق", "الفلسفة", "الملل والنحل", "السيرة النبوية"], "3": ["التوحيد", "التيارات الفكرية المعاصرة", "منهجية الرد على الشبهات", "المنطق", "الملل والنحل", "التفسير", "البلاغة"], "4": ["التوحيد", "التيارات الفكرية المعاصرة", "منهجية التفكير النقدي (مغالطات منطقية)", "المنطق", "الملل والنحل", "الحديث التحليلي", "الفقه"]}}, {"id": "tf", "name": "التفسير والحديث", "levels": {"1": ["القرآن الكريم والتجويد", "التفسير التحليلي", "التفسير الموضوعي", "علوم القرآن", "مناهج المفسرين", "الحديث التحليلي", "العقيدة", "التصوف والأخلاق"], "2": ["التفسير التحليلي", "التفسير الموضوعي", "مناهج المفسرين", "علوم القرآن", "شبهات حول القرآن الكريم", "الحديث التحليلي", "المنطق", "البلاغة"], "3": ["التفسير التحليلي", "الحديث التحليلي", "مناهج المحدثين", "علوم الحديث", "الدفاع عن السنة النبوية", "الجرح والتعديل", "التخريج", "السيرة النبوية"], "4": ["التفسير التحليلي", "الحديث التحليلي", "علوم الحديث وضوابط فهمه", "الدفاع عن السنة النبوية", "مناهج المحدثين", "الجرح والتعديل", "دراسة الأسانيد", "الفقه", "النحو"]}}, {"id": "fq", "name": "الفقه وأصوله", "levels": {"1": ["القرآن الكريم والتجويد", "الفقه المذهبي", "فقه مقارن", "آيات الأحكام", "أحاديث الأحكام", "أصول فقه", "قواعد فقهية", "قضايا فقهية معاصرة", "العقيدة"], "2": ["الفقه المذهبي", "فقه مقارن", "آيات أحكام", "أحاديث الأحكام", "أصول فقه", "مقاصد الشريعة الإسلامية", "آداب المفتي والمستفتي", "قضايا فقهية معاصرة", "التصوف والأخلاق"], "3": ["الفقه المذهبي", "فقه مقارن", "آيات الأحكام", "أحاديث الأحكام", "أصول الفقه", "مناهج البحث الفقهي", "قضايا فقهية معاصرة", "أحوال شخصية", "منطق", "علم اجتماع"], "4": ["الفقه المذهبي", "فقه مقارن", "آيات الأحكام", "أحاديث الأحكام", "أثر القواعد الأصولية", "الميراث", "قضايا فقهية معاصرة", "نحو", "السيرة النبوية"]}}, {"id": "ar", "name": "اللغة العربية", "levels": {"1": ["القرآن الكريم", "النحو", "الصرف", "تطبيقات إعرابية من الكتاب والسنة", "الأدب العربي وتاريخه", "العقيدة", "التفسير"], "2": ["النحو", "الصرف", "تطبيقات إعرابية من الكتاب والسنة", "الأدب", "البلاغة", "أصول لغة", "مناهج البحث اللغوي"], "3": ["النحو", "الصرف", "تطبيقات إعرابية من الكتاب والسنة", "البلاغة", "عَروض", "التصوف والأخلاق"], "4": ["النحو", "الصرف", "تطبيقات إعرابية من الكتاب والسنة", "بلاغة القرآن والسنة", "السيرة النبوية", "المنطق", "فقه"]}}]}];
  var stageNote = { s3: 'اختار التخصص الأول، وبعده المستوى.' };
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


  // ---- Sanad extras: progress, badges, ask-Sanad search, offline (all on this device) ----
  var AD = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AD[+d]; }); }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var done = lsGet('sanad.done', {});
  function isDone(id) { return !!done[id]; }
  function toggleDone(id) { if (done[id]) delete done[id]; else { done[id] = 1; markDay(); } lsSet('sanad.done', done); }
  function bump(k) { lsSet(k, (lsGet(k, 0) || 0) + 1); }

  // ملازم ومحاضرات بتنزل مع التطبيق نفسه (مش في القاعدة): بتتدمج مع القائمة على الجهاز
  var EXTRA = [{"id":"x-01","subject_id":"s1-l1-1bpio7d","kind":"exams","title":"أسئلة على جزء عمّ (١)","detail":"أسئلة مقالية","url":"https://mariamstudio-riwaq.github.io/files/notes/1-tafsir-juzamm-questions-1.pdf"},{"id":"x-02","subject_id":"s1-l1-1bpio7d","kind":"exams","title":"أسئلة سورة النبأ","detail":"د. شعبان","url":"https://mariamstudio-riwaq.github.io/files/notes/2-tafsir-nabaa-questions-shaaban.pdf"},{"id":"x-03","subject_id":"s1-l1-dubwyb-m2","kind":"lectures","title":"أحكام المسح على الخفين","detail":"من متن الرسالة لابن أبي زيد القيرواني","url":"https://mariamstudio-riwaq.github.io/files/notes/3-maliki-masah-khuffayn.pdf"},{"id":"x-04","subject_id":"s1-l1-1bpio7d","kind":"exams","title":"تدريبات سورة النبأ","detail":null,"url":"https://mariamstudio-riwaq.github.io/files/notes/4-tafsir-nabaa-drills.pdf"},{"id":"x-05","subject_id":"s1-l1-dubwyb-m2","kind":"summaries","title":"ملخص الفقه المالكي","detail":null,"url":"https://mariamstudio-riwaq.github.io/files/notes/5-maliki-summary.pdf"},{"id":"x-06","subject_id":"s1-l1-dubwyb-m2","kind":"lectures","title":"العمل في الصلوات","detail":"من الإحرام إلى قراءة الركعة الثانية - من متن الرسالة","url":"https://mariamstudio-riwaq.github.io/files/notes/6-maliki-prayer-actions.pdf"},{"id":"x-07","subject_id":"s1-l1-dubwyb-m2","kind":"lectures","title":"أحكام الأذان والإقامة","detail":"من متن الرسالة لابن أبي زيد القيرواني","url":"https://mariamstudio-riwaq.github.io/files/notes/7-maliki-adhan-iqama.pdf"},{"id":"x-08","subject_id":"s1-l1-1bpio7d","kind":"exams","title":"أسئلة على جزء عمّ (٢)","detail":"د. شعبان محمد عطية","url":"https://mariamstudio-riwaq.github.io/files/notes/8-tafsir-juzamm-questions-2.pdf"},{"id":"y2-09","subject_id":"s1-l2-1p29c63","kind":"exams","title":"أسئلة في السيرة النبوية","detail":null,"url":"https://mariamstudio-riwaq.github.io/files/notes/9-seerah-questions.pdf"},{"id":"x-10","subject_id":"s1-l1-dubwyb-m2","kind":"lectures","title":"أوقات الصلوات الخمس وأسماؤها","detail":"من متن الرسالة لابن أبي زيد القيرواني","url":"https://mariamstudio-riwaq.github.io/files/notes/10-maliki-prayer-times.pdf"},{"id":"x-11","subject_id":"s1-l1-dubwyb-m2","kind":"lectures","title":"صفة الوضوء وسننه وفرائضه","detail":"مع الاستنجاء والاستجمار - من متن الرسالة","url":"https://mariamstudio-riwaq.github.io/files/notes/11-maliki-wudu.pdf"},{"id":"x-12","subject_id":"s1-l1-dubwyb-m2","kind":"lectures","title":"أحكام التيمم","detail":"من متن الرسالة لابن أبي زيد القيرواني","url":"https://mariamstudio-riwaq.github.io/files/notes/12-maliki-tayammum.pdf"},{"id":"x-13","subject_id":"s1-l1-1bpio7d","kind":"exams","title":"إجابات أسئلة سورة النازعات","detail":null,"url":"https://mariamstudio-riwaq.github.io/files/notes/13-tafsir-naziat-answers.pdf"},{"id":"x-14","subject_id":"s1-l1-1bpio7d","kind":"exams","title":"تصحيح صواب وخطأ: سورة النبأ","detail":null,"url":"https://mariamstudio-riwaq.github.io/files/notes/14-tafsir-truefalse-key.pdf"},{"id":"x-15","subject_id":"s1-l1-dubwyb-m2","kind":"lectures","title":"مقدمة المذهب المالكي وفقه الطهارة","detail":"نبذة عن الإمام مالك والمذهب","url":"https://mariamstudio-riwaq.github.io/files/notes/15-maliki-intro.pdf"},{"id":"x-16","subject_id":"s1-l1-dubwyb-m2","kind":"lectures","title":"طهارة الماء والثوب والبقعة","detail":"وما يجزئ من اللباس في الصلاة","url":"https://mariamstudio-riwaq.github.io/files/notes/16-maliki-water-clothes.pdf"},{"id":"x-17","subject_id":"s1-l1-dubwyb-m2","kind":"exams","title":"نموذج امتحان فقه الطهارة","detail":"نسخة مصوّرة","url":"https://mariamstudio-riwaq.github.io/files/notes/17-maliki-exam-model.pdf"},{"id":"y2-18","subject_id":"s1-l2-1p29c63","kind":"summaries","title":"المختصر في السيرة النبوية","detail":"اختصار تهذيب سيرة ابن هشام - مسودة","url":"https://mariamstudio-riwaq.github.io/files/notes/18-seerah-mukhtasar.pdf"},{"id":"x-19","subject_id":"s1-l1-dubwyb-m2","kind":"lectures","title":"أحكام الغسل","detail":"من متن الرسالة لابن أبي زيد القيرواني","url":"https://mariamstudio-riwaq.github.io/files/notes/19-maliki-ghusl.pdf"},{"id":"x-20","subject_id":"s1-l1-1c058i5","kind":"lectures","title":"ملاحظات العقيدة","detail":"بخط اليد","url":"https://mariamstudio-riwaq.github.io/files/notes/20-aqeedah-notes-handwritten.pdf"},{"id":"x-21","subject_id":"s1-l2-zraug3","kind":"lectures","title":"ملاحظات مصطلح الحديث","detail":"بخط اليد - يفتح في Drive","url":"https://drive.google.com/file/d/1wvSnAzReXR0g80uB8OpTV9g-WfuSnCtu/view","drive":true},{"id":"x-22","subject_id":"s1-l2-1y6b9uk","kind":"lectures","title":"محاضرات تاريخ التشريع الإسلامي","detail":"د. أحمد عيد عبد الحميد - يفتح في Drive","url":"https://drive.google.com/file/d/1AidE1lc4TvUQfamo81RWvboqYjuutujs/view","drive":true,"k":"notes/tashri-lectures-ahmed-eid.pdf"},{"id":"x-23","subject_id":"s1-l2-v2wcnp","kind":"lectures","title":"محاضرة علوم القرآن","detail":"بخط اليد - يفتح في Drive","url":"https://drive.google.com/file/d/1wG18h4fHvXhgaC_LzBWIm6iAE4rtGNQc/view","drive":true},{"id":"x-24","subject_id":"s1-l1-y3bgiz","kind":"lectures","title":"محاضرة العطف والتوكيد","detail":"يفتح في Drive","url":"https://drive.google.com/file/d/1J0gm2X5d-fvRmihOhsCqszwyGi64cDK6/view","drive":true,"k":"notes/nahw-atf-tawkid-lecture.pdf"},{"id":"x-25","subject_id":"s1-l2-1p29c63","kind":"lectures","title":"محاضرة في السيرة النبوية","detail":"د. محمد رمضان خميس - يفتح في Drive","url":"https://drive.google.com/file/d/1xqmDVC04xrO2FBeucWzG8cGTOBXQNC0Q/view","drive":true,"k":"notes/seerah-lecture-khamis-2025-10-30.pdf"},{"id":"x-26","subject_id":"s1-l1-dubwyb-m1","kind":"lectures","title":"ملاحظات الفقه الشافعي","detail":"بخط اليد - يفتح في Drive","url":"https://drive.google.com/file/d/10CxsIzael4HIe9bDHg3r7Bpc6wEJ-yxH/view","drive":true},{"id":"y2-21","subject_id":"s1-l2-v2wcnp","kind":"lectures","title":"مذكرة علوم القرآن كاملة","detail":"المقرر كامل - يفتح في Drive","url":"https://drive.google.com/file/d/17VwxcHmgGgdUVewHvSI47A1Bw7pTIx_l/view","drive":true},{"id":"y2-22","subject_id":"s1-l2-v2wcnp","kind":"lectures","title":"مادة علوم القرآن","url":"https://mariamstudio-riwaq.github.io/files/notes/61-ulum-material.pdf"},{"id":"y2-23","subject_id":"s1-l2-v2wcnp","kind":"lectures","title":"الأحرف السبعة","detail":"موضوع من المقرر","url":"https://mariamstudio-riwaq.github.io/files/notes/62-ulum-ahruf-sab3a.pdf"},{"id":"y2-24","subject_id":"s1-l2-v2wcnp","kind":"summaries","title":"المهم في علوم القرآن","url":"https://drive.google.com/file/d/1G-if2jJAvPPVVETYh1AiWv-pzegr3uAg/view","drive":true,"detail":"يفتح في Drive"},{"id":"y2-25","subject_id":"s1-l2-v2wcnp","kind":"summaries","title":"ملخص علوم القرآن","url":"https://mariamstudio-riwaq.github.io/files/notes/63-ulum-summary.pdf"},{"id":"y2-26","subject_id":"s1-l2-v2wcnp","kind":"summaries","title":"ملخص الكتاب المقرر","url":"https://drive.google.com/file/d/1cpEQeE851e_WvQstp6VWcub8lEA3uFcR/view","drive":true,"detail":"يفتح في Drive"},{"id":"y2-27","subject_id":"s1-l2-v2wcnp","kind":"summaries","title":"المراجعة الشاملة","detail":"٢٠٢٦","url":"https://mariamstudio-riwaq.github.io/files/notes/64-ulum-review.pdf"},{"id":"y2-28","subject_id":"s1-l2-v2wcnp","kind":"exams","title":"نموذج امتحان علوم القرآن","url":"https://mariamstudio-riwaq.github.io/files/notes/65-ulum-exam.pdf"},{"id":"y2-29","subject_id":"s1-l2-v2wcnp","kind":"exams","title":"نماذج امتحانات (١)","url":"https://mariamstudio-riwaq.github.io/files/notes/66-ex-ulum-exams.pdf"},{"id":"y2-30","subject_id":"s1-l2-v2wcnp","kind":"exams","title":"نماذج امتحانات (٢)","url":"https://mariamstudio-riwaq.github.io/files/notes/67-ex-ulum-exams2.pdf"},{"id":"y2-31","subject_id":"s1-l2-v2wcnp","kind":"exams","title":"امتحان علوم القرآن ٢٠٢٥","detail":"نسخة مصورة","url":"https://mariamstudio-riwaq.github.io/files/notes/68-photos-quran.pdf"},{"id":"y2-32","subject_id":"s1-l2-v2wcnp","kind":"exams","title":"ورقة عمل علوم القرآن","detail":"نسخة مصورة","url":"https://mariamstudio-riwaq.github.io/files/notes/69-photos-ulum-worksheet.pdf"},{"id":"y2-33","subject_id":"s1-l2-zraug3","kind":"lectures","title":"مذكرة مصطلح الحديث كاملة","detail":"المستوى الثاني","url":"https://mariamstudio-riwaq.github.io/files/notes/70-hd-full-t2.pdf"},{"id":"y2-34","subject_id":"s1-l2-zraug3","kind":"lectures","title":"مادة مصطلح الحديث","detail":"المنهج كامل - يفتح في Drive","url":"https://drive.google.com/file/d/1Nnt832_A0WEGkMyjwAnDgpTCfKUqYNBR/view","drive":true},{"id":"y2-35","subject_id":"s1-l2-zraug3","kind":"lectures","title":"مذكرة مصطلح الحديث","detail":"رواق القليوبية","url":"https://mariamstudio-riwaq.github.io/files/notes/71-hd-mudhakkira.pdf"},{"id":"y2-36","subject_id":"s1-l2-zraug3","kind":"lectures","title":"ملزمة مصطلح الحديث","url":"https://mariamstudio-riwaq.github.io/files/notes/72-hd-alaa.pdf"},{"id":"y2-37","subject_id":"s1-l2-zraug3","kind":"summaries","title":"جدول مصطلحات علم الحديث","url":"https://mariamstudio-riwaq.github.io/files/notes/73-hd-unlabeled.pdf"},{"id":"y2-38","subject_id":"s1-l2-zraug3","kind":"summaries","title":"المراجعة النهائية","detail":"أسئلة وأجوبة - يفتح في Drive","url":"https://drive.google.com/file/d/1N3rwdJaaDZl4Yrm1aNrTd95jcM2vaOAl/view","drive":true},{"id":"y2-39","subject_id":"s1-l2-zraug3","kind":"summaries","title":"مراجعة نهائية مختصرة","url":"https://mariamstudio-riwaq.github.io/files/notes/74-hd-review-final.pdf"},{"id":"y2-40","subject_id":"s1-l2-zraug3","kind":"summaries","title":"مراجعة ليلة الامتحان","url":"https://drive.google.com/file/d/15-oT38fmICxbR6xIXPHfTBEHmmbijIw6/view","drive":true,"detail":"يفتح في Drive"},{"id":"y2-41","subject_id":"s1-l2-zraug3","kind":"exams","title":"أسئلة مصطلح الحديث","detail":"د. يسري عجور","url":"https://mariamstudio-riwaq.github.io/files/notes/75-hd-q-yusri.pdf"},{"id":"y2-42","subject_id":"s1-l2-zraug3","kind":"exams","title":"أسئلة مجمعة","url":"https://mariamstudio-riwaq.github.io/files/notes/76-hd-q-all.pdf"},{"id":"y2-43","subject_id":"s1-l2-zraug3","kind":"exams","title":"أسئلة مصطلح الحديث (٢)","url":"https://mariamstudio-riwaq.github.io/files/notes/77-hd-q-hadith.pdf"},{"id":"y2-44","subject_id":"s1-l2-zraug3","kind":"exams","title":"أسئلة شاملة في المصطلح","url":"https://mariamstudio-riwaq.github.io/files/notes/78-hd-q-mustalah.pdf"},{"id":"y2-45","subject_id":"s1-l2-zraug3","kind":"exams","title":"إجابات الأسئلة","detail":"د. محمود","url":"https://mariamstudio-riwaq.github.io/files/notes/79-hd-answers-mahmoud.pdf"},{"id":"y2-46","subject_id":"s1-l2-zraug3","kind":"exams","title":"نموذج امتحان (١)","url":"https://mariamstudio-riwaq.github.io/files/notes/80-ex-hd-exam.pdf"},{"id":"y2-47","subject_id":"s1-l2-zraug3","kind":"exams","title":"نماذج امتحانات","url":"https://mariamstudio-riwaq.github.io/files/notes/81-ex-hd-exams.pdf"},{"id":"y2-48","subject_id":"s1-l2-zraug3","kind":"exams","title":"نموذج امتحان (٢)","url":"https://mariamstudio-riwaq.github.io/files/notes/82-ex-hd-exam-t2.pdf"},{"id":"y2-49","subject_id":"s1-l2-zraug3","kind":"exams","title":"نموذج امتحان (٣)","url":"https://mariamstudio-riwaq.github.io/files/notes/83-ex-hd-exam-b.pdf"},{"id":"y2-50","subject_id":"s1-l2-zraug3","kind":"exams","title":"أسئلة مقالية","url":"https://mariamstudio-riwaq.github.io/files/notes/84-ex-hd-essay-t2.pdf"},{"id":"y2-51","subject_id":"s1-l2-1p29c63","kind":"summaries","title":"المراجعة النهائية","detail":"أسئلة وأجوبة","url":"https://mariamstudio-riwaq.github.io/files/notes/85-sira-review-aya.pdf"},{"id":"y2-52","subject_id":"s1-l2-1p29c63","kind":"exams","title":"أسئلة في السيرة","detail":"د. محمود","url":"https://mariamstudio-riwaq.github.io/files/notes/86-ex-sira-q-mahmoud.pdf"},{"id":"y2-53","subject_id":"s1-l2-1p29c63","kind":"exams","title":"امتحان التخلفات ٢٠٢٦","url":"https://mariamstudio-riwaq.github.io/files/notes/87-ex-sira-takhalluf2026.pdf"},{"id":"y2-54","subject_id":"s1-l2-1p29c63","kind":"exams","title":"امتحان العام الماضي","url":"https://mariamstudio-riwaq.github.io/files/notes/88-ex-sira-lastyear.pdf"},{"id":"y2-55","subject_id":"s1-l2-1p29c63","kind":"exams","title":"امتحان التخلفات","url":"https://mariamstudio-riwaq.github.io/files/notes/89-ex-sira-takhalluf.pdf"},{"id":"y2-56","subject_id":"s1-l2-1p29c63","kind":"exams","title":"نموذج امتحان (٢)","url":"https://mariamstudio-riwaq.github.io/files/notes/90-ex-sira-exam2.pdf"},{"id":"y2-57","subject_id":"s1-l2-1p29c63","kind":"exams","title":"١١٠ سؤال على سيرة ابن هشام","url":"https://mariamstudio-riwaq.github.io/files/notes/91-ex-sira-ibn-hisham110.pdf"},{"id":"y2-58","subject_id":"s1-l2-1p29c63","kind":"exams","title":"امتحان السيرة ٢٠٢٥","detail":"محلول - نسخة مصورة","url":"https://mariamstudio-riwaq.github.io/files/notes/92-photos-sira.pdf"},{"id":"y2-59","subject_id":"s1-l2-1hkzdyg","kind":"lectures","title":"المنهج كامل","url":"https://mariamstudio-riwaq.github.io/files/notes/93-aq-curriculum.pdf"},{"id":"y2-60","subject_id":"s1-l2-1hkzdyg","kind":"lectures","title":"مادة العقيدة والتصوف","url":"https://drive.google.com/file/d/1xJo1lOSR6hk1cY7TMeKueu2Cj6xPGTx2/view","drive":true,"detail":"يفتح في Drive"},{"id":"y2-61","subject_id":"s1-l2-1hkzdyg","kind":"lectures","title":"مقام الإخلاص","url":"https://mariamstudio-riwaq.github.io/files/notes/94-aq-maqam-ikhlas.pdf"},{"id":"y2-62","subject_id":"s1-l2-1hkzdyg","kind":"lectures","title":"مقاما التوبة والرضا","url":"https://mariamstudio-riwaq.github.io/files/notes/95-aq-maqam-tawba-rida.pdf"},{"id":"y2-63","subject_id":"s1-l2-1hkzdyg","kind":"lectures","title":"مقام اليقين","url":"https://mariamstudio-riwaq.github.io/files/notes/96-aq-maqam-yaqeen.pdf"},{"id":"y2-64","subject_id":"s1-l2-1hkzdyg","kind":"summaries","title":"دليل المراجعة","url":"https://mariamstudio-riwaq.github.io/files/notes/97-aq-summary.pdf"},{"id":"y2-65","subject_id":"s1-l2-1hkzdyg","kind":"summaries","title":"مسرد المصطلحات","url":"https://mariamstudio-riwaq.github.io/files/notes/98-aq-glossary.pdf"},{"id":"y2-66","subject_id":"s1-l2-1hkzdyg","kind":"exams","title":"أسئلة مقالية","url":"https://mariamstudio-riwaq.github.io/files/notes/99-aq-essay-q.pdf"},{"id":"y2-67","subject_id":"s1-l2-1hkzdyg","kind":"exams","title":"صواب وخطأ","url":"https://mariamstudio-riwaq.github.io/files/notes/100-aq-truefalse-q.pdf"},{"id":"y2-68","subject_id":"s1-l2-1hkzdyg","kind":"exams","title":"أسئلة السمعيات بالإجابة","url":"https://mariamstudio-riwaq.github.io/files/notes/101-aq-unnamed-4.pdf"},{"id":"y2-69","subject_id":"s1-l2-1hkzdyg","kind":"exams","title":"اختبارات في العقيدة","url":"https://mariamstudio-riwaq.github.io/files/notes/102-ex-aq-tests.pdf"},{"id":"y2-70","subject_id":"s1-l2-1hkzdyg","kind":"exams","title":"بنك الأسئلة","url":"https://mariamstudio-riwaq.github.io/files/notes/103-ex-aq-bank.pdf"},{"id":"y2-71","subject_id":"s1-l2-1hkzdyg","kind":"exams","title":"نموذج امتحان العقيدة","url":"https://mariamstudio-riwaq.github.io/files/notes/104-ex-aqeeda-exam.pdf"},{"id":"y2-72","subject_id":"s1-l2-1hkzdyg","kind":"exams","title":"امتحان العقيدة ٢٠٢٥","detail":"نسخة مصورة","url":"https://mariamstudio-riwaq.github.io/files/notes/105-photos-aqeeda.pdf"},{"id":"y2-73","subject_id":"s1-l2-y3bgiz","kind":"lectures","title":"مادة النحو","url":"https://drive.google.com/file/d/1WgjZ1DGhcwjfY5QtU3APvAHCouXLlN9y/view","drive":true,"detail":"يفتح في Drive"},{"id":"y2-74","subject_id":"s1-l2-y3bgiz","kind":"lectures","title":"مقرر النحو","url":"https://mariamstudio-riwaq.github.io/files/notes/106-nahw-course.pdf"},{"id":"y2-75","subject_id":"s1-l2-y3bgiz","kind":"lectures","title":"مادة النحو والصرف","detail":"مع أسئلة","url":"https://mariamstudio-riwaq.github.io/files/notes/107-nahw-sarf-pdf2.pdf"},{"id":"y2-76","subject_id":"s1-l2-y3bgiz","kind":"lectures","title":"النحو والصرف كاملًا","detail":"للطباعة - يفتح في Drive","url":"https://drive.google.com/file/d/1Cfxf3Nh3nHA3H_F8BJmAmib355LjC2iX/view","drive":true},{"id":"y2-77","subject_id":"s1-l2-y3bgiz","kind":"lectures","title":"توكيد الفعل","url":"https://mariamstudio-riwaq.github.io/files/notes/108-nahw-lec-tawkeed-fil.pdf"},{"id":"y2-78","subject_id":"s1-l2-y3bgiz","kind":"lectures","title":"العطف والتوكيد","detail":"عرض تقديمي","url":"https://mariamstudio-riwaq.github.io/files/notes/109-nahw-atf-tawkeed.pdf"},{"id":"y2-79","subject_id":"s1-l2-y3bgiz","kind":"lectures","title":"البدل والمنصوبات","detail":"عرض تقديمي","url":"https://mariamstudio-riwaq.github.io/files/notes/110-nahw-badal-mansubat.pdf"},{"id":"y2-80","subject_id":"s1-l2-y3bgiz","kind":"summaries","title":"المراجعة النهائية","url":"https://mariamstudio-riwaq.github.io/files/notes/111-final-review-nahw.pdf"},{"id":"y2-81","subject_id":"s1-l2-y3bgiz","kind":"summaries","title":"المراجعة النهائية بالإجابات المتوقعة","url":"https://mariamstudio-riwaq.github.io/files/notes/112-final-review-expected-answers.pdf"},{"id":"y2-82","subject_id":"s1-l2-y3bgiz","kind":"summaries","title":"إجابات جميع أسئلة النحو والصرف","url":"https://mariamstudio-riwaq.github.io/files/notes/113-answers-all-nahw-sarf.pdf"},{"id":"y2-83","subject_id":"s1-l2-y3bgiz","kind":"exams","title":"أسئلة النحو","detail":"د. أسامة","url":"https://mariamstudio-riwaq.github.io/files/notes/114-nahw-usama-q.pdf"},{"id":"y2-84","subject_id":"s1-l2-y3bgiz","kind":"exams","title":"أسئلة عامة في النحو","url":"https://mariamstudio-riwaq.github.io/files/notes/115-nahw-general-q.pdf"},{"id":"y2-85","subject_id":"s1-l2-y3bgiz","kind":"exams","title":"مراجعة عامة بالأسئلة","detail":"٢٠٢٦","url":"https://mariamstudio-riwaq.github.io/files/notes/116-nahw-exam-2026.pdf"},{"id":"y2-86","subject_id":"s1-l2-y3bgiz","kind":"exams","title":"الأسئلة المتوقعة","detail":"نحو وصرف","url":"https://mariamstudio-riwaq.github.io/files/notes/117-expected-q-nahw-sarf.pdf"},{"id":"y2-87","subject_id":"s1-l2-y3bgiz","kind":"exams","title":"أسئلة النحو (١)","url":"https://mariamstudio-riwaq.github.io/files/notes/118-ex-nahw-q.pdf"},{"id":"y2-88","subject_id":"s1-l2-y3bgiz","kind":"exams","title":"إجابة أسئلة النحو","url":"https://mariamstudio-riwaq.github.io/files/notes/119-ex-nahw-word.pdf"},{"id":"y2-89","subject_id":"s1-l2-y3bgiz","kind":"exams","title":"نموذج أسئلة","detail":"د. أسامة","url":"https://mariamstudio-riwaq.github.io/files/notes/120-ex-nahw-osama.pdf"},{"id":"y2-90","subject_id":"s1-l2-y3bgiz","kind":"exams","title":"أسئلة النحو (٢)","url":"https://mariamstudio-riwaq.github.io/files/notes/121-ex-nahw-mafool.pdf"},{"id":"y2-91","subject_id":"s1-l2-y3bgiz","kind":"exams","title":"أسئلة نحو وصرف","url":"https://mariamstudio-riwaq.github.io/files/notes/122-ex-nahw-sarf-q.pdf"},{"id":"y2-92","subject_id":"s1-l2-y3bgiz","kind":"exams","title":"امتحان النحو ٢٠٢٥","detail":"نسخة مصورة","url":"https://mariamstudio-riwaq.github.io/files/notes/123-photos-nahw.pdf"},{"id":"y2-93","subject_id":"s1-l2-y3b2c7","kind":"lectures","title":"مذكرة علم الصرف","detail":"أ/ أحمد نصر","url":"https://mariamstudio-riwaq.github.io/files/notes/124-sarf-material.pdf"},{"id":"y2-94","subject_id":"s1-l2-y3b2c7","kind":"lectures","title":"المحاضرة الرابعة","url":"https://mariamstudio-riwaq.github.io/files/notes/125-sarf-lecture4.pdf"},{"id":"y2-95","subject_id":"s1-l2-y3b2c7","kind":"lectures","title":"الثلاثي المجرد والمزيد","detail":"د. أسامة","url":"https://mariamstudio-riwaq.github.io/files/notes/126-sarf-next-lecture.pdf"},{"id":"y2-96","subject_id":"s1-l2-y3b2c7","kind":"lectures","title":"تصريف الأفعال","url":"https://mariamstudio-riwaq.github.io/files/notes/127-sarf-tasreef-afaal.pdf"},{"id":"y2-97","subject_id":"s1-l2-y3b2c7","kind":"exams","title":"أسئلة عامة في الصرف","url":"https://mariamstudio-riwaq.github.io/files/notes/128-sarf-general-q.pdf"},{"id":"y2-98","subject_id":"s1-l2-1y6b9uk","kind":"lectures","title":"مادة تاريخ التشريع","url":"https://drive.google.com/file/d/1ltxFg2x7xA7ruwL27yG-NuD1W_497Iud/view","drive":true,"detail":"يفتح في Drive"},{"id":"y2-99","subject_id":"s1-l2-1y6b9uk","kind":"lectures","title":"المحاضرات للطباعة","url":"https://mariamstudio-riwaq.github.io/files/notes/129-tashri-lectures-print.pdf"},{"id":"y2-100","subject_id":"s1-l2-1y6b9uk","kind":"lectures","title":"المحاضرة الأولى","detail":"بخط اليد","url":"https://mariamstudio-riwaq.github.io/files/notes/130-tashri-img2pdf-a.pdf"},{"id":"y2-101","subject_id":"s1-l2-1y6b9uk","kind":"lectures","title":"المحاضرتان الثانية والثالثة","detail":"بخط اليد - يفتح في Drive","url":"https://drive.google.com/file/d/1FqInyQpSNebGI2gEjVACJJpmpjaM-ElL/view","drive":true},{"id":"y2-102","subject_id":"s1-l2-1y6b9uk","kind":"summaries","title":"الملخص الشامل","url":"https://drive.google.com/file/d/1I3JpIXEgaFkYmrPGfeRQKWsKBo0QdCd1/view","drive":true,"detail":"يفتح في Drive"},{"id":"y2-103","subject_id":"s1-l2-1y6b9uk","kind":"summaries","title":"تلخيص المقرر","url":"https://drive.google.com/file/d/1MqehrFyvXu5taHWtHTKOm-b6scX1AsED/view","drive":true,"detail":"يفتح في Drive"},{"id":"y2-104","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"أسئلة مقالية","url":"https://mariamstudio-riwaq.github.io/files/notes/131-tashri-essay-q.pdf"},{"id":"y2-105","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"نموذج امتحان (١)","url":"https://mariamstudio-riwaq.github.io/files/notes/132-tashri-exam.pdf"},{"id":"y2-106","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"صواب وخطأ","url":"https://mariamstudio-riwaq.github.io/files/notes/133-tashri-truefalse-q.pdf"},{"id":"y2-107","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"امتحان نوفمبر ٢٠٢٦","url":"https://mariamstudio-riwaq.github.io/files/notes/134-tashri-exam-nov2026.pdf"},{"id":"y2-108","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"أسئلة اختيار من متعدد","url":"https://mariamstudio-riwaq.github.io/files/notes/135-ex-tashri-mcq.pdf"},{"id":"y2-109","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"أسئلة على المحاضرات","url":"https://mariamstudio-riwaq.github.io/files/notes/136-ex-tashri-lecq.pdf"},{"id":"y2-110","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"نموذج امتحان (٢)","url":"https://mariamstudio-riwaq.github.io/files/notes/137-ex-tashri-exam.pdf"},{"id":"y2-111","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"نموذج امتحان (٣)","url":"https://mariamstudio-riwaq.github.io/files/notes/138-ex-tashri-exam2.pdf"},{"id":"y2-112","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"امتحان التخلفات","url":"https://mariamstudio-riwaq.github.io/files/notes/139-ex-tashri-takhalluf.pdf"},{"id":"y2-113","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"امتحانات ٢٠٢٤","detail":"الدفعة السابقة","url":"https://mariamstudio-riwaq.github.io/files/notes/140-ex-tashri-exams2024.pdf"},{"id":"y2-114","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"اختبارات قصيرة","url":"https://mariamstudio-riwaq.github.io/files/notes/141-ex-tashri-qtests.pdf"},{"id":"y2-115","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"نماذج امتحانات","url":"https://mariamstudio-riwaq.github.io/files/notes/142-ex-tashri-models.pdf"},{"id":"y2-116","subject_id":"s1-l2-1y6b9uk","kind":"exams","title":"امتحان تاريخ التشريع ٢٠٢٥","detail":"نسخة مصورة","url":"https://mariamstudio-riwaq.github.io/files/notes/143-photos-tashri.pdf"},{"id":"y2-117","subject_id":"s1-l2-dubwyb-m0","kind":"lectures","title":"محاضرات الفقه الحنفي ١ - ١١","detail":"تبدأ بمصطلحات المذهب","url":"https://mariamstudio-riwaq.github.io/files/notes/144-hanafi-a.pdf"},{"id":"y2-118","subject_id":"s1-l2-dubwyb-m0","kind":"lectures","title":"محاضرة صلاة العيدين","detail":"د. أحمد نجم","url":"https://mariamstudio-riwaq.github.io/files/notes/145-hanafi-lectures.pdf"},{"id":"y2-119","subject_id":"s1-l2-dubwyb-m0","kind":"lectures","title":"مذكرة الفقه الحنفي","url":"https://mariamstudio-riwaq.github.io/files/notes/146-hanafi-mudhakkira.pdf"},{"id":"y2-120","subject_id":"s1-l2-dubwyb-m0","kind":"summaries","title":"الملخص الشامل","url":"https://drive.google.com/file/d/1QasKnn5QZ4o9cvrdSgvVUY3gxAai-kFQ/view","drive":true,"detail":"يفتح في Drive"},{"id":"y2-121","subject_id":"s1-l2-dubwyb-m0","kind":"summaries","title":"ملخص الفقه الحنفي (٢)","url":"https://mariamstudio-riwaq.github.io/files/notes/147-hanafi-summary2.pdf"},{"id":"y2-122","subject_id":"s1-l2-dubwyb-m0","kind":"exams","title":"اختبار الفقه الحنفي (١)","url":"https://mariamstudio-riwaq.github.io/files/notes/148-ex-hanafi-test.pdf"},{"id":"y2-123","subject_id":"s1-l2-dubwyb-m0","kind":"exams","title":"اختبارات الفقه الحنفي","url":"https://mariamstudio-riwaq.github.io/files/notes/149-ex-hanafi-tests.pdf"},{"id":"y2-124","subject_id":"s1-l2-dubwyb-m1","kind":"lectures","title":"المنهج كامل","url":"https://drive.google.com/file/d/1cI7Lvoz8rWrH2vweZ9c3wCVd_epa_RE3/view","drive":true,"detail":"يفتح في Drive"},{"id":"y2-125","subject_id":"s1-l2-dubwyb-m1","kind":"lectures","title":"نصاب الإبل","url":"https://mariamstudio-riwaq.github.io/files/notes/150-shafii-nisab-ibil.pdf"},{"id":"y2-126","subject_id":"s1-l2-dubwyb-m1","kind":"exams","title":"امتحان التخلفات","url":"https://mariamstudio-riwaq.github.io/files/notes/151-shafii-exam-takhalluf.pdf"},{"id":"y2-127","subject_id":"s1-l2-dubwyb-m1","kind":"exams","title":"أسئلة مقالية","url":"https://mariamstudio-riwaq.github.io/files/notes/152-shafii-essay-q.pdf"},{"id":"y2-128","subject_id":"s1-l2-dubwyb-m1","kind":"exams","title":"أسئلة مقالية (٢)","url":"https://mariamstudio-riwaq.github.io/files/notes/153-ex-shafii-essay-t2.pdf"},{"id":"y2-129","subject_id":"s1-l2-dubwyb-m1","kind":"exams","title":"أسئلة الفقه الشافعي","url":"https://mariamstudio-riwaq.github.io/files/notes/154-ex-shafii-questions.pdf"},{"id":"y2-130","subject_id":"s1-l2-dubwyb-m1","kind":"exams","title":"نموذج امتحان","url":"https://mariamstudio-riwaq.github.io/files/notes/155-ex-shafii-exam.pdf"},{"id":"y2-131","subject_id":"s1-l2-dubwyb-m1","kind":"exams","title":"امتحان الفقه الشافعي ٢٠٢٥","detail":"محلول - نسخة مصورة","url":"https://mariamstudio-riwaq.github.io/files/notes/156-photos-shafii.pdf"},{"id":"y2-132","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ١","url":"https://mariamstudio-riwaq.github.io/files/notes/157-maliki-lec1.pdf"},{"id":"y2-133","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ٢","url":"https://mariamstudio-riwaq.github.io/files/notes/158-maliki-lec2.pdf"},{"id":"y2-134","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ٣","url":"https://mariamstudio-riwaq.github.io/files/notes/159-maliki-lec3.pdf"},{"id":"y2-135","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ٤","url":"https://mariamstudio-riwaq.github.io/files/notes/160-maliki-lec4.pdf"},{"id":"y2-136","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ٥","url":"https://mariamstudio-riwaq.github.io/files/notes/161-maliki-lec5.pdf"},{"id":"y2-137","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ٦","url":"https://mariamstudio-riwaq.github.io/files/notes/162-maliki-lec6.pdf"},{"id":"y2-138","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ٧","url":"https://mariamstudio-riwaq.github.io/files/notes/163-maliki-lec7.pdf"},{"id":"y2-139","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ٨","url":"https://mariamstudio-riwaq.github.io/files/notes/164-maliki-lec8.pdf"},{"id":"y2-140","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ٩","url":"https://mariamstudio-riwaq.github.io/files/notes/184-maliki-lec9.pdf"},{"id":"y2-141","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ١٠","url":"https://mariamstudio-riwaq.github.io/files/notes/185-maliki-lec10.pdf"},{"id":"y2-142","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ١١","url":"https://mariamstudio-riwaq.github.io/files/notes/186-maliki-lec11.pdf"},{"id":"y2-143","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ١٢","url":"https://mariamstudio-riwaq.github.io/files/notes/187-maliki-lec12.pdf"},{"id":"y2-144","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ١٣","url":"https://mariamstudio-riwaq.github.io/files/notes/188-maliki-lec13.pdf"},{"id":"y2-145","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ١٤","url":"https://mariamstudio-riwaq.github.io/files/notes/189-maliki-lec14.pdf"},{"id":"y2-146","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"المحاضرة ١٥","url":"https://mariamstudio-riwaq.github.io/files/notes/190-maliki-lec15.pdf"},{"id":"y2-147","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"ملزمة الفقه المالكي","url":"https://mariamstudio-riwaq.github.io/files/notes/191-maliki-malzama.pdf"},{"id":"y2-148","subject_id":"s1-l2-dubwyb-m2","kind":"lectures","title":"الزكاة","url":"https://mariamstudio-riwaq.github.io/files/notes/192-maliki-zakat.pdf"},{"id":"y2-149","subject_id":"s1-l2-dubwyb-m2","kind":"summaries","title":"المراجعة الموسعة","url":"https://mariamstudio-riwaq.github.io/files/notes/193-maliki-expanded-review.pdf"},{"id":"y2-150","subject_id":"s1-l2-dubwyb-m2","kind":"summaries","title":"الملخص الشامل","url":"https://drive.google.com/file/d/1cDxHXRfLnea9Um0ZBctiBXTWeo7oZEs_/view","drive":true,"detail":"يفتح في Drive"},{"id":"y2-151","subject_id":"s1-l2-dubwyb-m2","kind":"exams","title":"مذكرة ٢٠٠ سؤال","url":"https://mariamstudio-riwaq.github.io/files/notes/194-maliki-mudhakkira200q.pdf"},{"id":"y2-152","subject_id":"s1-l2-dubwyb-m2","kind":"exams","title":"نموذج امتحان","url":"https://mariamstudio-riwaq.github.io/files/notes/195-ex-maliki-exam.pdf"},{"id":"y2-153","subject_id":"s1-l2-dubwyb-m2","kind":"exams","title":"امتحان الفقه المالكي ٢٠٢٥","detail":"نسخة مصورة","url":"https://mariamstudio-riwaq.github.io/files/notes/196-photos-m.pdf"},{"id":"y2-155","subject_id":"s1-l2-dubwyb-m1","kind":"exams","title":"أسئلة الفقه الشافعي بالإجابة","detail":"أ. محمد عبد اللطيف الرشيدي - يفتح في Drive","url":"https://drive.google.com/file/d/1l-uvxJ5mUZLpRtXNLB2QYGs9UD5YJ1xC/view","drive":true}];
  function withExtra(j) { var have = {}; (j || []).forEach(function (x) { have[x.id] = 1; }); return (j || []).concat(EXTRA.filter(function (x) { return !have[x.id]; })); }
  // all materials, fetched once per session; the last good copy is kept on the device for offline use
  var matP = null, MAT = withExtra(lsGet('sanad.mat', []));
  function fetchAllMat() {
    var out = [];
    function page(from) {
      return fetch(API + '/rest/v1/materials?select=id,subject_id,kind,title,detail,url,created_at&order=created_at.asc,id.asc&limit=1000&offset=' + from, { headers: hdr(false) }).then(function (r) {
        if (!r.ok) throw new Error('load');
        return r.json();
      }).then(function (j) { out = out.concat(j); return j.length === 1000 ? page(from + 1000) : out; });
    }
    return page(0);
  }
  function getAll(force) {
    if (!enabled()) return Promise.resolve(MAT);
    if (!matP || force) {
      matP = fetchAllMat().then(function (j) { MAT = withExtra(j); lsSet('sanad.mat', j); return MAT; }).catch(function () { matP = null; return MAT; });
    }
    return matP;
  }
  function bySubject(list) { var m = {}; list.forEach(function (x) { (m[x.subject_id] = m[x.subject_id] || []).push(x); }); return m; }
  function studyItems(arr) { return (arr || []).filter(function (x) { return x.kind !== 'exams'; }); }
  function subjStats(arr) { var st = studyItems(arr), d = st.filter(function (x) { return isDone(x.id); }).length; return { total: st.length, done: d, finished: st.length > 0 && d === st.length }; }
  function stats(list) {
    var g = bySubject(list), finished = 0, doneN = 0, exams = 0, notes = 0;
    list.forEach(function (x) { if (isDone(x.id)) { doneN++; if (x.kind === 'exams') exams++; if (x.id.slice(0, 2) === 'x-') notes++; } });
    Object.keys(g).forEach(function (k) { if (subjStats(g[k]).finished) finished++; });
    return { done: doneN, exams: exams, notes: notes, finished: finished, total: list.length };
  }
  var BADGES = [
    { id: 'b1', name: 'أول خطوة', desc: 'علّمت أول ملف «تم».', mark: '✓', ok: function (s) { return s.done >= 1; } },
    { id: 'b2', name: 'ماشي صح', desc: 'خمس ملفات تمّت.', mark: '٥', ok: function (s) { return s.done >= 5; } },
    { id: 'b3', name: 'مثابرة', desc: 'عشرين ملفًا تمّت.', mark: '٢٠', ok: function (s) { return s.done >= 20; } },
    { id: 'b4', name: 'أنهيت مادة', desc: 'خلّصت كل دروس وملخصات مادة كاملة.', mark: '★', ok: function (s) { return s.finished >= 1; } },
    { id: 'b5', name: 'ثلاث مواد', desc: 'أنهيت ثلاث مواد.', mark: '٣', ok: function (s) { return s.finished >= 3; } },
    { id: 'b6', name: 'جرّبت امتحان', desc: 'علّمت أول امتحان «تم».', mark: '؟', ok: function (s) { return s.exams >= 1; } },
    { id: 'b7', name: 'جاهز للاختبار', desc: 'خمس امتحانات تمّت.', mark: '٥', ok: function (s) { return s.exams >= 5; } },
    { id: 'b8', name: 'سألت سَند', desc: 'بحثت في ملفات سَند وطلعلك نتيجة.', mark: '؟', ok: function () { return lsGet('sanad.asks', 0) >= 1; } },
    { id: 'b9', name: 'سَند معاك بلا نت', desc: 'حفظت ملفًا للقراءة بدون إنترنت.', mark: '↓', ok: function () { return Object.keys(lsGet('sanad.off', {})).length >= 1; } },
    { id: 'b10', name: 'جامع الملازم', desc: 'خمس ملازم تمّت.', mark: '٥', ok: function (s) { return s.notes >= 5; } }
  ];
  function earned(s) { return BADGES.filter(function (b) { return b.ok(s); }); }
  function medalSvg(on, mark) {
    var w = document.createElement('span'); w.className = 'medal' + (on ? ' on' : '');
    w.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" class="m-ring"/><rect x="16" y="16" width="32" height="32" class="m-star"/><rect x="16" y="16" width="32" height="32" class="m-star" transform="rotate(45 32 32)"/><circle cx="32" cy="32" r="13" class="m-core"/></svg>';
    var t = document.createElement('b'); t.textContent = mark; w.appendChild(t); return w;
  }
  function badgeToast(before, after) {
    var nb = after.filter(function (b) { return before.indexOf(b.id) < 0; });
    if (!nb.length) return;
    var el = h('a', { class: 'toast', href: '#/me' }, '★ شارة جديدة: ' + nb[0].name);
    document.body.appendChild(el); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 4200);
  }

  // ---- ask Sanad: search inside the library's own files ----
  var FOLDERS = { aqeedah: 'العقيدة', fiqh: 'الفقه', hadith: 'الحديث', nahw: 'النحو', tafsir: 'التفسير', tajweed: 'القرآن والتجويد', books: 'كتب Drive', notes: 'الملازم' };
  var STOP = ' ما هو هي هل ماذا كيف لماذا في من علي عن الي ان هذا هذه ذلك التي الذي ايه ازاي يعني ';
  function nz(t) {
    return t.replace(/[\u064B-\u065F\u0670\u0640\u200e\u200f\u202a-\u202e]/g, '').replace(/[إأآٱ]/g, 'ا').replace(/ى|ی/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ک/g, 'ك');
  }
  function tokens(q) {
    return nz(q).split(/[^\u0621-\u064A]+/).filter(Boolean).map(function (w) { return w.length > 4 && w.indexOf('ال') === 0 ? w.slice(2) : w; })
      .filter(function (w) { return w.length > 1 && STOP.indexOf(' ' + w + ' ') < 0; });
  }
  // index file names as uploaded (the upload tool adds a numeric prefix)
  var IDXN = { aqeedah: '4-aqeedah', books: '1-books', fiqh: '2-fiqh', hadith: '7-hadith', nahw: '8-nahw', tafsir: '9-tafsir', tajweed: '10-tajweed', notes: '21-notes' };
  var shards = {};
  function loadShard(f) {
    if (!shards[f]) {
      shards[f] = fetch('index/' + (IDXN[f] || f) + '.json').then(function (r) { if (!r.ok) throw new Error('idx'); return r.json(); }).then(function (j) { j.forEach(function (d) { d.n = d.p.map(nz); }); return j; });
      shards[f].catch(function () { delete shards[f]; });
    }
    return shards[f];
  }
  function countIn(s, w) { var c = 0, i = -1; while ((i = s.indexOf(w, i + 1)) >= 0 && c < 20) c++; return c; }
  function searchIndex(q, only) {
    var tk = tokens(q); if (!tk.length) return Promise.resolve({ hits: [], tk: tk });
    var phrase = tk.join(' ');
    var list = only ? [only] : Object.keys(FOLDERS);
    return Promise.all(list.map(function (f) { return loadShard(f).then(function (docs) { return { f: f, docs: docs }; }); })).then(function (all) {
      var hits = [], loose = [];
      all.forEach(function (sh) { sh.docs.forEach(function (d) { d.n.forEach(function (pg, i) {
        if (!pg) return;
        var have = 0, score = 0;
        tk.forEach(function (w) { var c = countIn(pg, w); if (c) { have++; score += Math.min(c, 5); } });
        if (!have) return;
        if (tk.length > 1 && pg.indexOf(phrase) >= 0) score += 8;
        var hit = { folder: sh.f, file: d.f, page: i + 1, score: score, have: have, text: d.p[i], norm: pg };
        if (have === tk.length) hits.push(hit); else if (have >= Math.ceil(tk.length * 0.6)) loose.push(hit);
      }); }); });
      if (!hits.length) hits = loose;
      hits.sort(function (a, b) { return b.score - a.score; });
      return { hits: hits, tk: tk };
    });
  }
  function snippet(hit, tk) {
    var n = hit.norm, pos = -1;
    tk.forEach(function (w) { var i = n.indexOf(w); if (i >= 0 && (pos < 0 || i < pos)) pos = i; });
    var a = Math.max(0, pos - 60), b = Math.min(n.length, pos + 170);
    var out = [], marks = [];
    tk.forEach(function (w) { var i = a - 1; while ((i = n.indexOf(w, i + 1)) >= 0 && i < b) marks.push([i, i + w.length]); });
    marks.sort(function (x, y) { return x[0] - y[0]; });
    var cur = a;
    marks.forEach(function (m) { if (m[0] < cur) return; out.push(hit.text.slice(cur, m[0])); out.push(h('mark', { text: hit.text.slice(m[0], Math.min(m[1], b)) })); cur = m[1]; });
    out.push(hit.text.slice(cur, b));
    return h.apply(null, ['span', { class: 'snip' }, (a > 0 ? '… ' : '')].concat(out, [b < n.length ? ' …' : '']));
  }
  function matByFile(file) { for (var i = 0; i < MAT.length; i++) { var m = MAT[i]; if (m.k === file) return m; if (m.url && m.url.slice(-(file.length + 6)) === 'files/' + file) return m; } return null; }

  // ---- offline copies of single PDFs (kept on this device only) ----
  function offKey(u) { return u; }
  function saveOffline(url, btn) {
    if (!window.caches) { btn.textContent = 'مش مدعوم هنا'; return; }
    btn.disabled = true; btn.textContent = 'بنزّل…';
    caches.open('sanad-files').then(function (c) { return c.add(url); }).then(function () {
      var o = lsGet('sanad.off', {}); o[offKey(url)] = 1; lsSet('sanad.off', o); btn.disabled = false; btn.textContent = 'محفوظ للأوفلاين ✓'; btn.classList.add('on');
    }).catch(function () { btn.disabled = false; btn.textContent = 'ماتنزّلش، جرّب تاني'; });
  }

  // ---- prefs, favorites, study days, resume, today's pick, share image ----
  function fmtDay(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var theme = lsGet('sanad.theme', 'light'), fsz = lsGet('sanad.fs', 0);
  function applyPrefs() {
    document.documentElement.setAttribute('data-theme', theme); document.documentElement.setAttribute('data-fs', String(fsz));
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', theme === 'dark' ? '#171110' : '#7a1c2b');
  }
  applyPrefs();
  var days = lsGet('sanad.days', []);
  function markDay() { var t = fmtDay(new Date()); if (days.indexOf(t) < 0) { days.push(t); days = days.slice(-400); lsSet('sanad.days', days); } }
  function streak() { var n = 0, d = new Date(); if (days.indexOf(fmtDay(d)) < 0) d.setDate(d.getDate() - 1); while (days.indexOf(fmtDay(d)) >= 0) { n++; d.setDate(d.getDate() - 1); } return n; }
  function dayWord(n) { return n === 1 ? 'يوم' : n === 2 ? 'يومين' : (n >= 3 && n <= 10 ? ar(n) + ' أيام' : ar(n) + ' يوم'); }
  var favs = lsGet('sanad.fav', {});
  function toggleFav(id) { if (favs[id]) delete favs[id]; else favs[id] = 1; lsSet('sanad.fav', favs); }
  function openFile(it) { lsSet('sanad.last', { id: it.id, title: it.title, url: it.url, sid: it.subject_id }); markDay(); }
  function subjName(sid) { var n = byId[sid]; return n ? crumb(n) + ' · ' + n.name : ''; }
  function todayPick(list) {
    var saved = lsGet('sanad.today', null), t = fmtDay(new Date()), last = lsGet('sanad.last', null);
    if (saved && saved.d === t) { for (var i = 0; i < list.length; i++) if (list[i].id === saved.id) return list[i]; }
    var started = {}; list.forEach(function (x) { if (isDone(x.id)) started[x.subject_id] = 1; }); if (last) started[last.sid] = 1;
    var open = list.filter(function (x) { return x.kind !== 'exams' && !isDone(x.id); });
    var cand = open.filter(function (x) { return started[x.subject_id]; }); if (!cand.length) cand = open;
    if (!cand.length) return null;
    var pick = cand[Math.floor(Date.now() / 864e5) % cand.length]; lsSet('sanad.today', { d: t, id: pick.id }); return pick;
  }
  function shareImage(s, got, out) {
    var W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7a1c2b'); g.addColorStop(1, '#4a0f19'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#d9c38f'; x.lineWidth = 6; x.strokeRect(36, 36, W - 72, H - 72); x.lineWidth = 2; x.strokeRect(54, 54, W - 108, H - 108);
    x.direction = 'rtl'; x.textAlign = 'center'; var F = '"Noto Naskh Arabic","Geeza Pro","Segoe UI",Tahoma,sans-serif';
    x.fillStyle = '#f3dcae'; x.font = '700 120px ' + F; x.fillText('سَند', W / 2, 282);
    x.fillStyle = '#fff7e6'; x.font = '40px ' + F; x.fillText('مكتبة دراسية لطلاب رواق الأزهر', W / 2, 336);
    // medal: gold ring with an eight-point star
    var cx = W / 2, cy = 480; x.beginPath(); x.arc(cx, cy, 120, 0, 7); x.fillStyle = '#d9c38f'; x.fill();
    x.fillStyle = '#7a1c2b'; x.beginPath(); x.arc(cx, cy, 104, 0, 7); x.fill();
    x.fillStyle = '#d9c38f'; for (var r = 0; r < 2; r++) { x.save(); x.translate(cx, cy); x.rotate(r * Math.PI / 4); x.fillRect(-62, -62, 124, 124); x.restore(); }
    x.fillStyle = '#5e1420'; x.beginPath(); x.arc(cx, cy, 44, 0, 7); x.fill();
    x.fillStyle = '#f8e9c8'; x.font = '700 44px ' + F; x.fillText(ar(got.length), cx, cy + 15);
    x.fillStyle = '#fff7e6'; x.font = '700 58px ' + F; x.fillText('إنجازاتي في سَند', W / 2, 700);
    var stat = [[ar(s.done), 'ملف تمّ'], [ar(s.finished), 'مادة منتهية'], [ar(streak()), 'أيام متتالية']];
    stat.forEach(function (t, i) { var sx = 870 - i * 330; x.fillStyle = 'rgba(255,247,230,.10)'; x.fillRect(sx - 140, 750, 280, 190);
      x.strokeStyle = '#b8975a'; x.lineWidth = 2; x.strokeRect(sx - 140, 750, 280, 190);
      x.fillStyle = '#f3dcae'; x.font = '700 84px ' + F; x.fillText(t[0], sx, 850); x.fillStyle = '#fff7e6'; x.font = '34px ' + F; x.fillText(t[1], sx, 910); });
    x.fillStyle = '#fff7e6'; x.font = '36px ' + F; x.fillText('الشارات: ' + ar(got.length) + ' من ' + ar(BADGES.length), W / 2, 1010);
    x.font = '34px ' + F; got.slice(0, 6).forEach(function (b, i) { var col = i % 2, row = Math.floor(i / 2); x.fillStyle = '#d9c38f'; var bx = W / 2 + (col ? -250 : 250), by = 1070 + row * 56; x.fillText('★ ' + b.name, bx, by); });
    x.fillStyle = '#d9c38f'; x.fillRect(180, 1235, W - 360, 2);
    x.fillStyle = '#f3dcae'; x.direction = 'ltr'; x.font = '700 40px Georgia,serif'; x.fillText('Mariam Studio', W / 2, 1290);
    x.direction = 'rtl'; x.fillStyle = '#fff7e6'; x.font = '26px ' + F; x.fillText('مبادرة مستقلة غير تابعة للأزهر', W / 2, 1210);
    var fin = function () { c.toBlob(function (b) { out(b); }, 'image/png'); };
    var im = new Image(); im.onload = function () { x.save(); x.beginPath(); x.arc(W / 2, 122, 54, 0, 7); x.clip(); x.drawImage(im, W / 2 - 54, 68, 108, 108); x.restore();
      x.strokeStyle = '#d9c38f'; x.lineWidth = 3; x.beginPath(); x.arc(W / 2, 122, 55, 0, 7); x.stroke(); fin(); };
    im.onerror = fin; im.src = 'icon-192.png';
  }

  // ---- views ----
  var app = document.getElementById('app');
  function shell(children) {
    var cur = location.hash || '#/';
    var tab = function (href, label, on) { return h('a', { class: 'tab' + (on ? ' active' : ''), href: href }, label); };
    return [
      h('div', { class: 'appbar', style: 'background-image:url(banner.jpg)' }, h('div', { class: 'shade' }), h('div', { class: 'ctl' },
        h('button', { class: 'cbtn', type: 'button', 'aria-label': 'الوضع الليلي', onclick: function (ev) { theme = theme === 'dark' ? 'light' : 'dark'; lsSet('sanad.theme', theme); applyPrefs(); ev.currentTarget.textContent = theme === 'dark' ? '☀' : '☾'; } }, theme === 'dark' ? '☀' : '☾'),
        h('button', { class: 'cbtn', type: 'button', 'aria-label': 'تصغير الخط', onclick: function () { fsz = Math.max(0, fsz - 1); lsSet('sanad.fs', fsz); applyPrefs(); } }, 'أ−'),
        h('button', { class: 'cbtn', type: 'button', 'aria-label': 'تكبير الخط', onclick: function () { fsz = Math.min(3, fsz + 1); lsSet('sanad.fs', fsz); applyPrefs(); } }, 'أ+')), h('div', { class: 'appbar-text' }, h('span', { class: 'appbar-name', text: 'سَند' }), h('span', { class: 'appbar-sub', text: 'مكتبة دراسية لطلاب رواق الأزهر' }))),
      h('nav', { class: 'tabbar', 'aria-label': 'التنقل' }, tab('#/', 'الرئيسية', cur === '#/' || cur === ''), tab('#/n/s1', 'المراحل', cur.indexOf('#/n/') === 0 || cur.indexOf('#/books/') === 0), tab('#/me', 'إنجازاتي', cur === '#/me'), tab('#/about', 'عن المكتبة', cur === '#/about')),
      h.apply(null, ['div', { class: 'body', style: 'display:flex;flex-direction:column;gap:12px' }].concat(children))
    ];
  }
  function render(children) { app.replaceChildren.apply(app, shell(children)); window.scrollTo(0, 0); }
  function back(n) { var p = n.parent; return h('div', null, h('a', { class: 'back', href: p ? '#/n/' + p.id : '#/' }, '› ', p ? p.name : 'الرئيسية')); }
  function linkRows(items) { return h.apply(null, ['div', null].concat(items.map(function (i) { return h(i.href ? 'a' : 'div', i.href ? (i.ext ? { class: 'row', href: i.href, target: '_blank', rel: 'noopener noreferrer' } : (/\.pdf/.test(i.href) ? { class: 'row', href: i.href, target: '_blank', rel: 'noopener noreferrer' } : { class: 'row', href: i.href })) : { class: 'row' }, h('span', null, h('span', { class: 'row-name', text: i.name }), i.detail ? h('span', { class: 'row-detail', text: i.detail }) : null), i.href ? h('span', { class: 'chev', text: '‹' }) : null); }))); }

  function home() {
    var results = h('div'), content = h('div'), prog = h('div', { style: 'display:flex;flex-direction:column;gap:10px' });
    var input = h('input', { class: 'search', type: 'search', placeholder: 'اسأل سَند: اكتب كلمة أو سؤال، مثلًا شروط التواتر', 'aria-label': 'اسأل سَند' });
    var seq = 0, timer = null, scope = '';
    function runContent() {
      var q = input.value.trim(), my = ++seq; content.replaceChildren();
      if (!q || tokens(q).length === 0) return;
      content.appendChild(h('p', { class: 'empty', text: 'بدوّر في ملفات سَند…' }));
      Promise.all([getAll(), searchIndex(q, scope)]).then(function (rr) {
        if (my !== seq) return; var r = rr[1]; content.replaceChildren();
        if (MAT.length) r.hits = r.hits.filter(function (x) { return matByFile(x.file) || bookByKey(x.file); }); // only files that are actually listed in Sanad
        var chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'المادة' });
        [['', 'الكل']].concat(Object.keys(FOLDERS).map(function (f) { return [f, FOLDERS[f]]; })).forEach(function (c) {
          chips.appendChild(h('button', { class: 'chip' + (c[0] === scope ? ' on' : ''), type: 'button', onclick: function () { scope = c[0]; runContent(); } }, c[1]));
        });
        content.appendChild(h('div', { class: 'label', text: 'في ملفات سَند' })); content.appendChild(chips);
        if (!r.hits.length) { content.appendChild(h('p', { class: 'empty', text: 'ملقيتش الكلمة دي في الملفات المكتوبة. جرّب كلمة تانية أو أقصر.' })); }
        else {
          var before = earned(stats(MAT)).map(function (b) { return b.id; }); bump('sanad.asks');
          var shown = 0, box = h('div'), more = h('button', { class: 'btn ghost', type: 'button' }, 'اعرض المزيد');
          var draw = function () { r.hits.slice(shown, shown + 12).forEach(function (hit) {
            var m = matByFile(hit.file), sub = m && byId[m.subject_id], bk = !m && bookByKey(hit.file), bl = bk && byId[bk.lv];
            var bu = bk ? bookUrl(bk.b) : null, ext = bk && /^https?:/.test(bu);
            box.appendChild(h('a', { class: 'hit', href: m ? (m.drive ? m.url : m.url + '#page=' + hit.page) : (bk ? (ext ? bu : bu + '#page=' + hit.page) : 'files/' + hit.file + '#page=' + hit.page), target: '_blank', rel: 'noopener noreferrer', onclick: function () { if (m) openFile(m); } },
              h('b', { text: m ? m.title : (bk ? bk.b.name : hit.file) }),
              h('span', { class: 'row-detail', text: (sub ? crumb(sub) + ' · ' + sub.name + ' · ' : (bk ? 'الكتب المقررة · ' + (bl ? bl.name : '') + ' · ' : FOLDERS[hit.folder] + ' · ')) + 'صفحة ' + ar(hit.page) + ((bk && ext) || (m && m.drive) ? ' (يفتح في Drive)' : '') }),
              snippet(hit, r.tk)));
          }); shown += 12; more.style.display = shown < r.hits.length ? '' : 'none'; };
          more.addEventListener('click', draw);
          content.appendChild(h('p', { class: 'fact', text: ar(r.hits.length) + ' نتيجة' + (r.hits.length >= 60 ? ' (الأقرب فوق)' : '') }));
          content.appendChild(box); content.appendChild(more); draw();
          badgeToast(before, earned(stats(MAT)));
        }
        content.appendChild(h('p', { class: 'note', text: 'البحث بيقرا الملفات المكتوبة بس، والملفات المصوّرة بخط اليد مش بتظهر فيه. النص متقري آليًا فممكن يبقى فيه أخطاء بسيطة.' }));
      }).catch(function () { if (my !== seq) return; content.replaceChildren(h('p', { class: 'err', text: 'البحث محتاج إنترنت في أول مرة. جرّب تاني.' })); });
    }
    input.addEventListener('input', function () {
      var q = input.value.trim(); results.replaceChildren(); clearTimeout(timer);
      if (!q) { seq++; content.replaceChildren(); return; }
      var r = searchable.filter(function (n) { return n.name.indexOf(q) >= 0; });
      if (r.length) results.appendChild(linkRows(r.map(function (n) { return { name: n.name, href: '#/n/' + n.id, detail: crumb(n) }; })));
      timer = setTimeout(runContent, 350);
    });
    var quizCard = h('a', { class: 'progcard', href: '#/quiz' }, h('span', null, h('b', { text: 'اختبر نفسك' }), h('span', { class: 'row-detail', text: 'أسئلة على جزء عم من ملفات المكتبة بإجاباتها' })), h('span', { class: 'chev', text: '‹' }));
    render([h('label', { class: 'label' }, 'اسأل سَند'), input, results, content, prog, quizCard,
      h.apply(null, ['div', { class: 'stages' }].concat(stages.map(function (s) { return h('a', { class: 'stage', href: '#/n/' + s.id }, h('img', { class: 'stage-edge', src: 'edge.jpg', alt: '' }), h('span', { class: 'stage-name', text: s.name }), h('span', { class: 'stage-desc', text: s.children.map(function (l) { return l.name; }).join(s.id === 's3' ? ' · ' : ' و') })); }))),
      h('p', { class: 'note', text: 'نسخة قيد الإعداد، والمحتوى هيتضاف تباعًا. مبادرة مستقلة مش تابعة للأزهر.' }), h('p', { class: 'note', text: 'الإصدار ٢٫٣' })]);
    getAll().then(function (l) {
      var cards = [], last = lsGet('sanad.last', null), s = stats(l);
      if (last && last.url) cards.push(h('a', { class: 'progcard resume', href: last.url, target: '_blank', rel: 'noopener noreferrer', onclick: function () { markDay(); } }, h('span', null, h('b', { text: 'كمّل من حيث وقفت' }), h('span', { class: 'row-detail', text: last.title }), h('span', { class: 'row-detail', text: subjName(last.sid) })), h('span', { class: 'chev', text: '‹' })));
      var tp = todayPick(l);
      if (tp) cards.push(h('a', { class: 'progcard today' + (isDone(tp.id) ? ' fin' : ''), href: tp.url, target: '_blank', rel: 'noopener noreferrer', onclick: function () { openFile(tp); } }, h('span', null, h('b', { text: isDone(tp.id) ? 'ذاكر النهارده ✓ خلّصته' : 'ذاكر النهارده' }), h('span', { class: 'row-detail', text: tp.title }), h('span', { class: 'row-detail', text: subjName(tp.subject_id) })), h('span', { class: 'chev', text: '‹' })));
      var st = streak();
      if (s.done || st) cards.push(h('a', { class: 'progcard', href: '#/me' }, h('span', null, h('b', { text: 'تقدّمك' }), h('span', { class: 'row-detail', text: ar(s.done) + ' ملف تمّ · ' + ar(earned(s).length) + ' من ' + ar(BADGES.length) + ' شارات' + (st ? ' · ' + dayWord(st) + ' متتالية' : '') })), h('span', { class: 'chev', text: '‹' })));
      var fc = l.filter(function (x) { return favs[x.id]; }).length;
      if (fc) cards.push(h('a', { class: 'progcard', href: '#/fav' }, h('span', null, h('b', { text: '★ المفضلة' }), h('span', { class: 'row-detail', text: ar(fc) + ' ملف' })), h('span', { class: 'chev', text: '‹' })));
      prog.replaceChildren.apply(prog, cards);
    });
  }

  function favPage() {
    var box = h('div');
    render([h('h1', { text: 'المفضلة' }), h('p', { class: 'fact', text: 'الملفات اللي علّمتها بنجمة. محفوظة على جهازك بس.' }), box, h('div', null, h('a', { class: 'back', href: '#/' }, '› الرئيسية'))]);
    getAll().then(function (l) {
      var f = l.filter(function (x) { return favs[x.id]; });
      if (!f.length) { box.appendChild(h('p', { class: 'empty', text: 'لسه مفيش ملفات في المفضلة. اضغط «☆ المفضلة» تحت أي ملف.' })); return; }
      f.forEach(function (it) { box.appendChild(h('a', { class: 'hit', href: it.url, target: '_blank', rel: 'noopener noreferrer', onclick: function () { openFile(it); } }, h('b', { text: it.title }), h('span', { class: 'row-detail', text: subjName(it.subject_id) }))); });
    });
  }

  // ---- ask-yourself quizzes: questions from the library's own files, kept on this device ----
  var QUIZZES = [{"id":"naziat-words","title":"معاني مفردات سورة النازعات","src":"من ملف «أسئلة على جزء عم» بإجاباتها","q":[{"t":"سورة النازعات من حيث النزول:","c":["مكية","مدنية","مختلف فيها فلا تصح","نزلت مرتين"],"a":0},{"t":"عدد آيات سورة النازعات:","c":["٤٦","٤٠","٥٢","٣٦"],"a":0},{"t":"الاستفهام في قوله تعالى «هَلْ أَتَاكَ حَدِيثُ مُوسَى» جاء لغرض:","c":["التشويق","الإنكار","الاستبعاد","التوبيخ"],"a":0},{"t":"الاستفهام في قوله تعالى «فَقُلْ هَلْ لَكَ إِلَى أَنْ تَزَكَّى» جاء لغرض:","c":["العرض","النفي","التعجيز","التقرير"],"a":0},{"t":"ما معنى قوله تعالى «النَّازِعَاتِ»؟","c":["الملائكة","بالية","مضطربة أو خائفة","ما بين طلوع الشمس إلى نصف النهار"],"a":0},{"t":"ما معنى قوله تعالى «السَّابِقَاتِ»؟","c":["النفخة الثانية","ما بين طلوع الشمس إلى نصف النهار","الملائكة","ذليلة"],"a":2},{"t":"ما معنى قوله تعالى «الْمُدَبِّرَاتِ أَمْرًا»؟","c":["ما بين طلوع الشمس إلى نصف النهار","النفخة الأولى","أرض المحشر","الملائكة"],"a":3},{"t":"ما معنى قوله تعالى «تَرْجُفُ»؟","c":["بالية","ظهرت للناس مرأى العين","تضطرب","تليها"],"a":2},{"t":"ما معنى قوله تعالى «الرَّاجِفَةُ»؟","c":["النفخة الأولى","ما بين الظهر إلى غروب الشمس","المطهَّر","أرض المحشر"],"a":0},{"t":"ما معنى قوله تعالى «الرَّادِفَةُ»؟","c":["النفخة الثانية","تجبّر","المطهَّر","الملائكة"],"a":0},{"t":"ما معنى قوله تعالى «تَتْبَعُهَا»؟","c":["مرجعها إلى الله","المكان المنخفض","الملائكة","تليها"],"a":3},{"t":"ما معنى قوله تعالى «وَاجِفَةٌ»؟","c":["اسم مكان","بالية","مضطربة أو خائفة","النفخة الثانية"],"a":2},{"t":"ما معنى قوله تعالى «خَاشِعَةٌ»؟","c":["ما بين الظهر إلى غروب الشمس","رجعة","تصير خاشعًا","ذليلة"],"a":3},{"t":"ما معنى قوله تعالى «الْحَافِرَةِ»؟","c":["لقب حاكم مصر","النفخة الثانية","القبور","مرجعها إلى الله"],"a":2},{"t":"ما معنى قوله تعالى «نَخِرَةٌ»؟","c":["المرجع أو المنقلب","بالية","مضطربة أو خائفة","المكان المنخفض"],"a":1},{"t":"ما معنى قوله تعالى «كَرَّةٌ»؟","c":["الملائكة","ما بين الظهر إلى غروب الشمس","رجعة","المطهَّر"],"a":2},{"t":"ما معنى قوله تعالى «زَجْرَةٌ»؟","c":["قدّم الدنيا على الآخرة","أرشدك وأدلك","صيحة مع غضب","الملائكة"],"a":2},{"t":"ما معنى قوله تعالى «السَّاهِرَةِ»؟","c":["تضطرب","بالية","عظة يتعظ بها","أرض المحشر"],"a":3},{"t":"ما معنى قوله تعالى «الْوَادِ»؟","c":["ذليلة","مضطربة أو خائفة","المطهَّر","المكان المنخفض"],"a":3},{"t":"ما معنى قوله تعالى «الْمُقَدَّسِ»؟","c":["المطهَّر","مضطربة أو خائفة","تضطرب","ذليلة"],"a":0},{"t":"ما معنى قوله تعالى «طُوًى»؟","c":["المطهَّر","اسم مكان","ما بين الظهر إلى غروب الشمس","تضطرب"],"a":1},{"t":"ما معنى قوله تعالى «فِرْعَوْنَ»؟","c":["لقب حاكم مصر","الملائكة","أظلم ليلها","أرض المحشر"],"a":0},{"t":"ما معنى قوله تعالى «طَغَى»؟","c":["المرجع أو المنقلب","العقاب مع الإذلال","المطهَّر","تجبّر"],"a":3},{"t":"ما معنى قوله تعالى «تَزَكَّى»؟","c":["تتطهر","النفخة الثانية","أرشدك وأدلك","مرجعها إلى الله"],"a":0},{"t":"ما معنى قوله تعالى «وَأَهْدِيَكَ»؟","c":["لقب حاكم مصر","القبور","الملائكة","أرشدك وأدلك"],"a":3},{"t":"ما معنى قوله تعالى «فَتَخْشَى»؟","c":["المكان المنخفض","ما يتمتع به الإنسان من منافع الحياة","عظة يتعظ بها","تصير خاشعًا"],"a":3},{"t":"ما معنى قوله تعالى «نَكَالٌ»؟","c":["أرض المحشر","تليها","الملائكة","العقاب مع الإذلال"],"a":3},{"t":"ما معنى قوله تعالى «لَعِبْرَةٍ»؟","c":["عظة يتعظ بها","صيحة مع غضب","ما يتمتع به الإنسان من منافع الحياة","تصير خاشعًا"],"a":0},{"t":"ما معنى قوله تعالى «وَأَغْطَشَ لَيْلَهَا»؟","c":["النفخة الأولى","أظلم ليلها","قدّم الدنيا على الآخرة","رجعة"],"a":1},{"t":"ما معنى قوله تعالى «مَتَاعًا»؟","c":["ظهرت للناس مرأى العين","ما يتمتع به الإنسان من منافع الحياة","قدّم الدنيا على الآخرة","رجعة"],"a":1},{"t":"ما معنى قوله تعالى «وَبَرَزَتِ الْجَحِيمُ»؟","c":["اسم مكان","ظهرت للناس مرأى العين","القبور","عظة يتعظ بها"],"a":1},{"t":"ما معنى قوله تعالى «وَآثَرَ الْحَيَاةَ الدُّنْيَا»؟","c":["قدّم الدنيا على الآخرة","النفخة الأولى","ذليلة","ظهرت للناس مرأى العين"],"a":0},{"t":"ما معنى قوله تعالى «الْمَأْوَى»؟","c":["ظهرت للناس مرأى العين","المرجع أو المنقلب","قدّم الدنيا على الآخرة","الملائكة"],"a":1},{"t":"ما معنى قوله تعالى «مُنتَهَاهَا»؟","c":["تضطرب","مرجعها إلى الله","ظهرت للناس مرأى العين","بالية"],"a":1},{"t":"ما معنى قوله تعالى «عَشِيَّةً»؟","c":["اسم مكان","ما بين الظهر إلى غروب الشمس","صيحة مع غضب","تجبّر"],"a":1},{"t":"ما معنى قوله تعالى «ضُحَاهَا»؟","c":["ظهرت للناس مرأى العين","لقب حاكم مصر","تتطهر","ما بين طلوع الشمس إلى نصف النهار"],"a":3}]},{"id":"nabaa-words","title":"معاني مفردات سورة النبأ","src":"من ملف «أسئلة وتدريبات سورة النبأ» بإجاباتها","q":[{"t":"من أسماء سورة النبأ:","c":["المعصرات","القارعة","الزلزلة","القدر"],"a":0},{"t":"سورة النبأ من حيث النزول:","c":["مكية","مدنية","مختلف فيها فلا تصح","نزلت مرتين"],"a":0},{"t":"ما معنى قوله تعالى «فُتِحَتِ السَّمَاءُ»؟","c":["المكان المرتفع الذي يجلس فيه الراصد","تشققت وتصدعت","حُرِّكت ونُسفت","مرجعًا ومصيرًا"],"a":1},{"t":"ما معنى قوله تعالى «سُيِّرَتِ الْجِبَالُ»؟","c":["محددًا معلومًا","حُرِّكت ونُسفت","قيح وصديد أهل النار","موضع فوز، وهي الجنة"],"a":1},{"t":"ما معنى قوله تعالى «سَرَابًا»؟","c":["جماعات جماعات","على مستوى واحد في الحسن والبهاء","البقيع الذي يُرى في الصحراء من بعيد كأنه ماء","يوم القيامة، سمي بذلك لأن الله يفصل فيه بين عباده"],"a":2},{"t":"ما معنى قوله تعالى «مِرْصَادًا»؟","c":["المكان المرتفع الذي يجلس فيه الراصد","ماكثين مقيمين","الماء الحار المغلي","موضع فوز، وهي الجنة"],"a":0},{"t":"ما معنى قوله تعالى «الطَّاغِينَ»؟","c":["المكان المرتفع الذي يجلس فيه الراصد","يوم القيامة، سمي بذلك لأن الله يفصل فيه بين عباده","جمعنا أقوالهم وأفعالهم بدقة","المتجاوزين الحد"],"a":3},{"t":"ما معنى قوله تعالى «مَآبًا»؟","c":["البوق الذي ينفخ فيه الملك يوم القيامة","لا يؤمنون بوجود حساب","مرجعًا ومصيرًا","مددًا متطاولة لا تنتهي"],"a":2},{"t":"ما معنى قوله تعالى «لَابِثِينَ»؟","c":["تشققت وتصدعت","ماكثين مقيمين","جماعات جماعات","موضع فوز، وهي الجنة"],"a":1},{"t":"ما معنى قوله تعالى «أَحْقَابًا»؟","c":["المكان المرتفع الذي يجلس فيه الراصد","ماكثين مقيمين","مرجعًا ومصيرًا","مددًا متطاولة لا تنتهي"],"a":3},{"t":"ما معنى قوله تعالى «حَمِيمًا»؟","c":["الماء الحار المغلي","ماكثين مقيمين","البقيع الذي يُرى في الصحراء من بعيد كأنه ماء","لا يؤمنون بوجود حساب"],"a":0},{"t":"ما معنى قوله تعالى «غَسَّاقًا»؟","c":["البقيع الذي يُرى في الصحراء من بعيد كأنه ماء","قيح وصديد أهل النار","لا يؤمنون بوجود حساب","مرجعًا ومصيرًا"],"a":1},{"t":"ما معنى قوله تعالى «لَا يَرْجُونَ حِسَابًا»؟","c":["حُرِّكت ونُسفت","البقيع الذي يُرى في الصحراء من بعيد كأنه ماء","لا يؤمنون بوجود حساب","قيح وصديد أهل النار"],"a":2},{"t":"ما معنى قوله تعالى «أَحْصَيْنَاهُ»؟","c":["المتجاوزين الحد","ماكثين مقيمين","جمعنا أقوالهم وأفعالهم بدقة","لا يؤمنون بوجود حساب"],"a":2},{"t":"ما معنى قوله تعالى «مَفَازًا»؟","c":["موضع فوز، وهي الجنة","البنت البكر الحسناء","البوق الذي ينفخ فيه الملك يوم القيامة","الماء الحار المغلي"],"a":0},{"t":"ما معنى قوله تعالى «كَوَاعِبَ»؟","c":["المتجاوزين الحد","مرجعًا ومصيرًا","البنت البكر الحسناء","لا يؤمنون بوجود حساب"],"a":2},{"t":"ما معنى قوله تعالى «أَتْرَابًا»؟","c":["على مستوى واحد في الحسن والبهاء","جماعات جماعات","الماء الحار المغلي","ماكثين مقيمين"],"a":0},{"t":"ما معنى قوله تعالى «يَوْمَ الْفَصْلِ»؟","c":["ماكثين مقيمين","المتجاوزين الحد","مددًا متطاولة لا تنتهي","يوم القيامة، سمي بذلك لأن الله يفصل فيه بين عباده"],"a":3},{"t":"ما معنى قوله تعالى «مِيقَاتًا»؟","c":["تشققت وتصدعت","يوم القيامة، سمي بذلك لأن الله يفصل فيه بين عباده","محددًا معلومًا","موضع فوز، وهي الجنة"],"a":2},{"t":"ما معنى قوله تعالى «الصُّورِ»؟","c":["البوق الذي ينفخ فيه الملك يوم القيامة","محددًا معلومًا","على مستوى واحد في الحسن والبهاء","البنت البكر الحسناء"],"a":0},{"t":"ما معنى قوله تعالى «أَفْوَاجًا»؟","c":["جماعات جماعات","موضع فوز، وهي الجنة","الماء الحار المغلي","على مستوى واحد في الحسن والبهاء"],"a":0}]},{"id":"juzamma-tf","title":"صواب وخطأ في جزء عم","src":"من ملف «تصحيح صواب وخطأ»","tf":true,"q":[{"t":"سورة النبأ من السور المدنية الخالصة.","a":false,"fix":"سورة النبأ سورة مكية."},{"t":"السبع الشداد في قوله تعالى «وَبَنَيْنَا فَوْقَكُمْ سَبْعًا شِدَادًا» هي سبع سماوات بعضها فوق بعض.","a":true,"fix":"السبع الشداد هي السماوات السبع في اتساعها وإحكامها."},{"t":"الرادفة في قوله تعالى «تَتْبَعُهَا الرَّادِفَةُ» هي النفخة الأولى.","a":false,"fix":"الرادفة هي النفخة الثانية."},{"t":"قوله تعالى «عَبَسَ وَتَوَلَّى» عتاب من الله لنبيه في إعراضه عن عبد الله بن حرام.","a":false,"fix":"العتاب كان بسبب عبد الله بن أم مكتوم رضي الله عنه."},{"t":"المراد بالرسول في قوله تعالى «إِنَّهُ لَقَوْلُ رَسُولٍ كَرِيمٍ» هو رسول الله ﷺ.","a":false,"fix":"المقصود سيدنا جبريل عليه السلام."},{"t":"لفظ «مُطَهَّرَةٍ» في «مَرْفُوعَةٍ مُطَهَّرَةٍ» معناه عالية القدر.","a":false,"fix":"مطهرة أي منزهة من الدنس والنقص والزيادة."},{"t":"قوله تعالى «وَمَا أَدْرَاكَ مَا يَوْمُ الدِّينِ» استفهام حقيقي لبيان هل يعلم وقوعه أم لا.","a":false,"fix":"الاستفهام هنا للتهويل والتعظيم لشأن يوم القيامة، وليس لطلب المعرفة."},{"t":"قوله تعالى «فِي أَيِّ صُورَةٍ مَا شَاءَ رَكَّبَكَ» أي ركبك في أبهى الصور وأجملها.","a":true,"fix":"ركبك في أبهى الصور وأجملها."},{"t":"خلت سورة عبس من التنويه بشأن القرآن الكريم.","a":false,"fix":"السورة نوهت بشأن القرآن في قوله «كَلَّا إِنَّهَا تَذْكِرَةٌ... فِي صُحُفٍ مُكَرَّمَةٍ مَرْفُوعَةٍ مُطَهَّرَةٍ»."},{"t":"السؤال في قوله تعالى «يَسْأَلُونَكَ عَنِ السَّاعَةِ» كان لمجرد طلب الفهم.","a":false,"fix":"كان سؤال المشركين من باب التعجيز والاستبعاد والاستهزاء."},{"t":"سورة التكوير مدنية خالصة.","a":false,"fix":"سورة التكوير مكية بالاتفاق."},{"t":"تناولت سورة التكوير الحديث عن عموم الملائكة.","a":false,"fix":"تناولت سيدنا جبريل عليه السلام بصفة خاصة ووصفته بالقوة والأمانة."},{"t":"نوهت سورة التكوير بشأن القرآن الكريم.","a":true,"fix":"في قوله تعالى «وَمَا هُوَ بِقَوْلِ شَيْطَانٍ رَجِيمٍ»."},{"t":"وصفت السورة رسول الله ﷺ بـ«صَاحِبِكُمْ» تذكيرًا للمشركين بصدقه وأمانته.","a":true,"fix":"«صاحبكم» تذكير للمشركين بصدقه وأمانته مما يوجب تصديقه."},{"t":"وصف الصبح في سورة التكوير بـ«التنفس» على سبيل الكناية.","a":true,"fix":"كناية عن امتداد ضوئه وانشقاق الفجر."},{"t":"الأفق المبين هو الشفق الذي يكون بعد الغروب.","a":false,"fix":"الأفق المبين هو جهة مطلع الشمس ناحية المشرق، حيث رأى النبي ﷺ جبريل عليه السلام."},{"t":"قوله تعالى «كَلَّا سَيَعْلَمُونَ ثُمَّ كَلَّا سَيَعْلَمُونَ» تكرار يفيد التهديد والوعيد الأكيد.","a":true,"fix":"التكرار يفيد التأكيد والرد على المكذبين بوقوع البعث."},{"t":"«الطَّامَّةُ الْكُبْرَى» سميت بذلك لأنها تطم على كل أمر هائل مفظع لعظم أهوالها.","a":true,"fix":"سميت بذلك لعظم أهوالها."},{"t":"«فَالْمُدَبِّرَاتِ أَمْرًا» أي الملائكة تدبر الأمر من السماء إلى الأرض بأمر الله عز وجل.","a":true,"fix":"هم الملائكة الموكلون بتنفيذ أوامر الله وتدبير شؤون الخلائق."},{"t":"«مَتَاعًا لَكُمْ وَلِأَنْعَامِكُمْ» أي عيشة لكم ولأنعامكم في هذه الدار إلى يوم القيامة.","a":true,"fix":"المتاع هو ما ينتفع به لوقت محدد، وهو زاد الحياة الدنيا."}]}];
  var quizBest = lsGet('sanad.quiz', {});
  function quizHome() {
    var box = h('div', { style: 'display:flex;flex-direction:column;gap:12px' });
    render([h('h1', { text: 'اختبر نفسك' }), h('p', { class: 'fact', text: 'أسئلة من ملفات المكتبة بإجاباتها. نتيجتك بتتحفظ على جهازك بس.' }), box, h('div', null, h('a', { class: 'back', href: '#/' }, '› الرئيسية'))]);
    QUIZZES.forEach(function (z) {
      var b = quizBest[z.id];
      box.appendChild(h('a', { class: 'progcard', href: '#/quiz/' + z.id }, h('span', null, h('b', { text: z.title }), h('span', { class: 'row-detail', text: ar(z.q.length) + ' سؤال · ' + z.src }), b != null ? h('span', { class: 'row-detail', text: 'أحسن نتيجة: ' + ar(b) + ' من ' + ar(z.q.length) }) : null), h('span', { class: 'chev', text: '‹' })));
    });
  }
  function quizPlay(id) {
    var z = null; QUIZZES.forEach(function (x) { if (x.id === id) z = x; });
    if (!z) return quizHome();
    var i = 0, score = 0;
    function fin() {
      if (score > (quizBest[z.id] != null ? quizBest[z.id] : -1)) { quizBest[z.id] = score; lsSet('sanad.quiz', quizBest); }
      var msg = score === z.q.length ? 'علامة كاملة! ممتاز.' : (score >= z.q.length * 0.7 ? 'قريب من الكمال. راجع اللي غلطت فيه وحاول تاني.' : 'بداية كويسة. راجع الملف من صفحة المادة وحاول تاني.');
      render([h('h1', { text: z.title }),
        h('div', { class: 'card' }, h('b', { text: 'خلّصت!' }), h('p', { class: 'fact', text: 'نتيجتك: ' + ar(score) + ' من ' + ar(z.q.length) + ' صح' }), h('p', { class: 'fact', text: msg }),
          h('button', { class: 'btn', type: 'button', onclick: function () { quizPlay(id); } }, 'العب تاني'),
          h('a', { class: 'btn ghost', href: '#/quiz', style: 'text-align:center;text-decoration:none;line-height:28px' }, 'كل الاختبارات'))]);
    }
    function ask() {
      if (i >= z.q.length) return fin();
      var q = z.q[i], locked = false;
      var res = h('p', { class: 'fact' });
      var next = h('button', { class: 'btn', type: 'button', style: 'display:none', onclick: function () { i++; ask(); } }, i + 1 === z.q.length ? 'شوف النتيجة' : 'السؤال التالي');
      var card = h('div', { class: 'card' }, h('b', { text: q.t }));
      var labels = z.tf ? ['صواب', 'خطأ'] : q.c;
      labels.forEach(function (label, ci) {
        var btn = h('button', { class: 'chip', type: 'button', style: 'width:100%;text-align:right', onclick: function () {
          if (locked) return; locked = true;
          var ok = z.tf ? (q.a === (ci === 0)) : (ci === q.a);
          if (ok) { score++; btn.style.background = '#2a6a4a'; btn.style.color = '#fff'; btn.style.borderColor = '#2a6a4a'; }
          else {
            btn.style.background = '#9b1c1c'; btn.style.color = '#fff'; btn.style.borderColor = '#9b1c1c';
            var right = card.querySelectorAll('.chip')[z.tf ? (q.a ? 0 : 1) : q.a];
            if (right) { right.style.background = '#2a6a4a'; right.style.color = '#fff'; right.style.borderColor = '#2a6a4a'; }
          }
          res.className = ok ? 'ok' : 'err';
          res.textContent = ok ? 'إجابة صح ✓' : 'غلط. الصح: ' + (z.tf ? (q.a ? 'صواب' : 'خطأ') : q.c[q.a]);
          if (z.tf) card.appendChild(h('p', { class: 'fact', text: q.fix }));
          next.style.display = '';
        } }, label);
        card.appendChild(btn);
      });
      card.appendChild(res); card.appendChild(next);
      render([h('h1', { text: z.title }),
        h('div', { class: 'pbar' }, h('div', { class: 'pfill', style: 'width:' + Math.round(i / z.q.length * 100) + '%' }), h('span', { text: 'سؤال ' + ar(i + 1) + ' من ' + ar(z.q.length) })),
        card,
        h('div', null, h('a', { class: 'back', href: '#/quiz' }, '› كل الاختبارات'))]);
    }
    ask();
  }

  function me() {
    var box = h('div', { style: 'display:flex;flex-direction:column;gap:12px' });
    render([h('h1', { text: 'إنجازاتي' }), h('p', { class: 'fact', text: 'تقدّمك محفوظ على جهازك إنت بس. من غير حساب ومن غير ما حد يشوفه.' }), box,
      h('div', null, h('a', { class: 'back', href: '#/' }, '› الرئيسية'))]);
    getAll().then(function (l) {
      var s = stats(l), got = earned(s).map(function (b) { return b.id; });
      box.replaceChildren(
        h('div', { class: 'statrow' },
          h('div', { class: 'stat' }, h('b', { text: ar(s.done) }), h('span', { text: 'ملف تمّ' })),
          h('div', { class: 'stat' }, h('b', { text: ar(s.finished) }), h('span', { text: 'مادة منتهية' })),
          h('div', { class: 'stat' }, h('b', { text: ar(got.length) + '/' + ar(BADGES.length) }), h('span', { text: 'شارات' })),
          h('div', { class: 'stat' }, h('b', { text: ar(streak()) }), h('span', { text: 'أيام متتالية' }))),
        h.apply(null, ['div', { class: 'badges' }].concat(BADGES.map(function (b) { var on = got.indexOf(b.id) >= 0;
          return h('div', { class: 'badge' + (on ? ' on' : '') }, medalSvg(on, b.mark), h('b', { text: b.name }), h('span', { text: b.desc })); }))),
        h('button', { class: 'btn', type: 'button', onclick: function (ev) { var bt = ev.currentTarget; bt.disabled = true; shareImage(s, earned(s), function (blob) { bt.disabled = false; var url = URL.createObjectURL(blob), f = null; try { f = new File([blob], 'sanad-achievements.png', { type: 'image/png' }); } catch (e) {}
          var shown = h('div', { class: 'sharebox' }, h('img', { src: url, alt: 'إنجازاتي في سَند' }), h('a', { class: 'btn ghost', href: url, download: 'sanad-achievements.png' }, 'احفظ الصورة')); box.insertBefore(shown, bt.nextSibling);
          if (f && navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: 'إنجازاتي في سَند' }).catch(function () {}); }); } }, 'شارك إنجازاتي كصورة'),
        h('p', { class: 'note', text: 'علّم أي ملف «تم» من صفحة المادة، والشارات بتتفتح لوحدها.' }),
        h('button', { class: 'btn ghost small', type: 'button', onclick: function () { if (!confirm('تصفير كل علامات «تم» من على الجهاز ده؟')) return; done = {}; lsSet('sanad.done', done); me(); } }, 'تصفير تقدّمي'));
    });
  }

  function about() {
    var kids = [h('h1', { text: 'عن المكتبة' }), h('p', { class: 'fact', text: 'الفكرة وحدودها باختصار.' }),
      h('p', { text: '«سَند» مكتبة دراسية لطلاب رواق الأزهر، من إعداد مريم رضا، هدفها تجميع محاضرات رواق الأزهر للعلوم الشرعية والعربية في مكان واحد منظم: متقسمة بالمراحل والمستويات، ومع كل مادة ملخصات الدروس وامتحانات السنين اللي فاتت، عشان أي طالب يرجعلها في أي وقت وبضغطة زر.' }),
      h('p', { text: 'المكتبة مبادرة مستقلة لتنظيم المحتوى المنشور، مش تطبيق رسمي ولا تابعة للأزهر الشريف أو إدارة رواق الأزهر. المواد هتتضاف من مصادرها المنشورة بعد مراجعة شروط إعادة المشاركة، مع نسبة كل مادة لمصدرها.' }),
      h('div', null, h('a', { class: 'btn', href: 'https://files.instinct.com/avhv1a8x6fiy?via=wa', target: '_blank', rel: 'noopener noreferrer', style: 'display:inline-block;text-decoration:none;line-height:28px;margin:6px 0 14px' }, 'تعرّف على مريم رضا')),
      h('p', { text: 'علامات «تم» والشارات والملفات المحفوظة للأوفلاين بتتحفظ على جهازك بس، مفيش حساب ومفيش بيانات بتتبعت لحد.' }),
      h('div', null, h('a', { class: 'back', href: '#/' }, '› الرئيسية')),
      h('div', null, h('a', { class: 'row-detail', href: '#/admin' }, isOwner() ? 'دخول المشرفة (مسجّلة)' : 'دخول المشرفة'))];
    render(kids);
  }

  function admin() {
    var msg = h('p', { class: 'err' });
    if (isOwner()) {
      render([h('h1', { text: 'المشرفة' }), h('p', { class: 'ok', text: 'مسجّلة الدخول. افتح أي مادة وأضف الروابط من تحت.' }),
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
    function load(fresh) {
      box.replaceChildren(h('p', { class: 'empty', text: 'بحمّل…' }));
      var mine = kind;
      getAll(fresh).then(function (all) {
        if (mine !== kind) return;
        var allSub = all.filter(function (x) { return x.subject_id === n.id; });
        var items = allSub.filter(function (x) { return x.kind === kind; });
        cache[n.id + ':' + kind] = items;
        box.replaceChildren();
        var ps = subjStats(allSub);
        if (ps.total) box.appendChild(h('div', { class: 'pbar', title: 'تقدّمك في الدروس والملخصات' }, h('div', { class: 'pfill', style: 'width:' + Math.round(ps.done / ps.total * 100) + '%' }), h('span', { text: 'الدروس والملخصات: ' + ar(ps.done) + ' من ' + ar(ps.total) + (ps.finished ? ' · أنهيت المادة ✓' : '') })));
        if (!items.length) box.appendChild(h('p', { class: 'empty', text: 'لسه مفيش محتوى هنا. بيتضاف تباعًا من مصادره.' }));
        items.forEach(function (it) {
          var u = safeUrl(it.url);
          var el = h(u ? 'a' : 'div', u ? { class: 'item', href: u, target: '_blank', rel: 'noopener noreferrer', onclick: function () { openFile(it); } } : { class: 'item' }, h('b', { text: it.title }), it.detail ? h('span', { class: 'row-detail', text: it.detail }) : null, u && !it.drive && !/\.pdf($|\?)/i.test(u) ? h('small', { text: u }) : null);
          var tools = u ? h('div', { class: 'item-tools' }, h('button', { class: 'tbtn' + (favs[it.id] ? ' on' : ''), type: 'button', 'aria-pressed': favs[it.id] ? 'true' : 'false', onclick: function (ev) { toggleFav(it.id); var on = !!favs[it.id]; ev.currentTarget.classList.toggle('on', on); ev.currentTarget.setAttribute('aria-pressed', on ? 'true' : 'false'); ev.currentTarget.textContent = on ? '★ في المفضلة' : '☆ المفضلة'; } }, favs[it.id] ? '★ في المفضلة' : '☆ المفضلة'), h('button', { class: 'tbtn' + (isDone(it.id) ? ' on' : ''), type: 'button', 'aria-pressed': isDone(it.id) ? 'true' : 'false', onclick: function (ev) {
              var b4 = earned(stats(MAT)).map(function (x) { return x.id; }); toggleDone(it.id); var on = isDone(it.id); ev.currentTarget.classList.toggle('on', on); ev.currentTarget.setAttribute('aria-pressed', on ? 'true' : 'false'); ev.currentTarget.textContent = on ? '✓ تم' : 'علّم تم';
              badgeToast(b4, earned(stats(MAT))); load(); } }, isDone(it.id) ? '✓ تم' : 'علّم تم'), (it.drive ? null : (function () { var sv = lsGet('sanad.off', {})[offKey(u)]; var ob = h('button', { class: 'tbtn' + (sv ? ' on' : ''), type: 'button', onclick: function () { saveOffline(u, ob); } }, sv ? 'محفوظ للأوفلاين ✓' : 'احفظ للأوفلاين'); return ob; })())) : null;
          if (isOwner() && it.id.slice(0, 2) !== 'x-') {
            var wrap = h('div', null, el, tools, h('div', { class: 'owner-row' },
              h('button', { class: 'btn ghost small', type: 'button', onclick: function () {
                if (!confirm('حذف «' + it.title + '»؟')) return;
                call('/rest/v1/materials?id=eq.' + encodeURIComponent(it.id), { method: 'DELETE' }, true).then(function (r) { if (!r.ok) throw 0; load(true); }).catch(function () { alert('ماتحذفش، جرّب تاني.'); });
              } }, 'حذف')));
            box.appendChild(wrap);
          } else { box.appendChild(h('div', { class: 'itemwrap' }, el, tools)); }
        });
        if (isOwner()) box.appendChild(addForm());
      }).catch(function () {
        if (mine !== kind) return;
        var c = cache[n.id + ':' + kind];
        box.replaceChildren(h('p', { class: 'err', text: c ? 'مفيش اتصال. ده آخر محتوى اتحمّل.' : 'تعذّر تحميل المحتوى. تأكد من الإنترنت وجرّب تاني.' }));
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
        if (!t.value.trim()) { m.textContent = 'اكتب العنوان.'; return; }
        if (!url) { m.textContent = 'الرابط لازم يبدأ بـ https://'; return; }
        call('/rest/v1/materials', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ subject_id: n.id, kind: kind, title: t.value.trim(), detail: d.value.trim() || null, url: url }) }, true)
          .then(function (r) { if (!r.ok) throw 0; load(true); }).catch(function () { m.textContent = 'ماتضافتش. سجّل الدخول تاني وجرّب.'; });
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
      if (n.children.some(function (x) { return x.subject || x.children; })) getAll().then(function (l) {
        var g = bySubject(l);
        var leaves = function (x) { return x.children ? x.children.reduce(function (a, c) { return a.concat(leaves(c)); }, []) : [x]; };
        n.children.forEach(function (x) {
          var arr = []; leaves(x).forEach(function (lf) { arr = arr.concat(g[lf.id] || []); });
          var st = subjStats(arr); if (!st.total) return;
          var row = document.querySelector('a.row[href="#/n/' + x.id + '"] > span'); if (!row) return;
          row.appendChild(h('span', { class: 'row-detail', text: ar(st.done) + ' من ' + ar(st.total) + ' تمّ' + (st.finished ? ' ✓' : '') }));
        });
      });
    } else leaf(n);
  }

  // Required books per level. Only verified titles go here: { levelId: [{ name: '', detail: '' }] }
  var DR = function (id) { return 'https://drive.google.com/file/d/' + id + '/view'; };
  var BOOKS = { 's1-l1': [
    { name: 'البرهان في تجويد القرآن', detail: 'التجويد', f: 'tajweed/7-tajweed-book-burhan.pdf' },
    { name: 'تحفة الأطفال مع الشرح', detail: 'التجويد، رابط Drive', url: DR('1vnsVklfvA_Jdbdj5Cf_1sgyjpSLk2chS'), drive: 1 },
    { name: 'تفسير جزء عم للشيخ أحمد شاكر', detail: 'التفسير', f: 'tafsir/1-tafsir-book-juz-amma.pdf' },
    { name: 'تيسير فتح المبدي', detail: 'الحديث', f: 'hadith/3-hadith-book-tayseer-fath-mubdi.pdf' },
    { name: 'اللباب في شرح الكتاب لعبد الغني الميداني', detail: 'الفقه الحنفي', f: 'fiqh/10-hanafi-book-lubab.pdf' },
    { name: 'التحفة السنية بشرح المقدمة الآجرومية', detail: 'النحو', f: 'nahw/5-nahw-book-tuhfa-sunniyya.pdf' },
    { name: 'دروس التصريف', detail: 'الصرف، محمد محيي الدين عبد الحميد', f: 'nahw/6-nahw-book-tasrif-lessons.pdf' },
    { name: 'تيسير العقيدة بشرح الخريدة', detail: 'العقيدة، رابط Drive', url: DR('1djcLiU6JimfmVSzQ85wCjDth7jAz55FD'), drive: 1, k: 'books/t1-khareeda.pdf' },
    { name: 'مختصر تفسير ابن كثير', detail: 'التفسير، رابط Drive', url: DR('1cf6dngkHhaHRlF6VCaGshGY-xnDDuNP0'), drive: 1, k: 'books/t1-ibnkathir.pdf' },
    { name: 'الفواكه الدواني', detail: 'الفقه المالكي، رابط Drive', url: DR('1cN2DFYXmohQwVH0kBzw95Qx5RFjl8JPA'), drive: 1, k: 'books/t1-fawakih.pdf' },
    { name: 'تحفة الطلاب', detail: 'الفقه الشافعي، رابط Drive', url: DR('1j5TBF6FAa8t1f1rCd0HT5NlgJn_FG49O'), drive: 1, k: 'books/t1-tuhfat-tullab.pdf' },
    { name: 'المنقذ من الضلال', detail: 'رابط Drive', url: DR('1exM2rqHbbnEVEYDf8bv84lxfQjc89MZI'), drive: 1, k: 'books/t1-munqidh.pdf' }
  ], 's1-l2': [
    { name: 'التحفة السنية بشرح المقدمة الآجرومية', detail: 'النحو، رابط Drive', url: DR('1JkeZuwiIm6kxgaNgtnEOwTNVBWfb7zoZ'), drive: 1 },
    { name: 'دروس التصريف', detail: 'الصرف، رابط Drive', url: DR('1O02j2OuH5r3kyBrfcJI1_d9U2-WJr2JP'), drive: 1 },
    { name: 'تهذيب سيرة ابن هشام (الجزء الأول)', detail: 'السيرة النبوية، رابط Drive', url: DR('1YVH_gFHM7pvUPROzJA1J0PwiOxfpZ5KL'), drive: 1, k: 'books/t2-seerah-1.pdf' },
    { name: 'تهذيب سيرة ابن هشام (الجزء الثاني)', detail: 'السيرة النبوية، رابط Drive', url: DR('1K33D5M--bD3uJM5xasFXCOa6DbrnSW8p'), drive: 1, k: 'books/t2-seerah-2.pdf' },
    { name: 'منهج الفرقان في علوم القرآن (١)', detail: 'علوم القرآن، رابط Drive', url: DR('1J2L4hH8OqURz30kK0Dh0WYuRVTdxx-DK'), drive: 1, k: 'books/t2-furqan-1.pdf' },
    { name: 'منهج الفرقان في علوم القرآن (٢)', detail: 'علوم القرآن، رابط Drive', url: DR('1c2adVWhUYtvaLFHAln2eT2lismV7iJxn'), drive: 1, k: 'books/t2-furqan-2.pdf' },
    { name: 'المهذب في مصطلح الحديث', detail: 'مصطلح الحديث، رابط Drive', url: DR('1tUvz3oXFl19A2XojvD6F_llxTM2jEXPb'), drive: 1, k: 'books/t2-muhadhdhab-mustalah.pdf' },
    { name: 'تاريخ التشريع الإسلامي', detail: 'تاريخ التشريع، رابط Drive', url: DR('14axwqtA1XPucy-oME0dLIWBTCC5m-oO6'), drive: 1, k: 'books/t2-tarikh-tashri.pdf' },
    { name: 'المنقذ من الضلال (عبد الحليم محمود)', detail: 'العقيدة والتصوف، رابط Drive', url: DR('1NQBfub4LWTLNRkpQelSD07LtrSapfBKu'), drive: 1 }
  ] };
  function bookUrl(b) { return b.url || (b.f ? 'files/' + b.f : null); }
  function bookByKey(key) {
    for (var lv in BOOKS) for (var i = 0; i < BOOKS[lv].length; i++) { var b = BOOKS[lv][i]; if ((b.f || b.k) === key) return { b: b, lv: lv }; }
    return null;
  }
  function books(n) {
    if (!n) return home();
    var list = BOOKS[n.id] || [];
    var kids = [h('h1', { text: '\uD83D\uDCDA الكتب المقررة' }), h('p', { class: 'fact', text: crumb(n) ? crumb(n) : n.name })];
    if (list.length) kids.push(linkRows(list.map(function (b) { var u = bookUrl(b); return { name: b.name, detail: b.detail, href: u, ext: !!(u && /^https?:/.test(u)) }; })));
    else kids.push(h('p', { class: 'note', text: 'الكتب المقررة للمستوى ده هتتضاف هنا قريبًا.' }));
    kids.push(h('div', null, h('a', { class: 'back', href: '#/n/' + n.id }, '› ', n.name)));
    render(kids);
  }

  function route() {
    var hs = location.hash || '#/';
    if (hs === '#/about') return about();
    if (hs === '#/admin') return admin();
    if (hs === '#/me') return me();
    if (hs === '#/fav') return favPage();
    if (hs === '#/quiz') return quizHome();
    if (hs.indexOf('#/quiz/') === 0) return quizPlay(hs.slice(7));
    if (hs.indexOf('#/books/') === 0) return books(byId[hs.slice(8)]);
    if (hs.indexOf('#/n/') === 0) { var want = hs.slice(4), tgt = byId[want] || legacy[want]; if (tgt && !byId[want] && history.replaceState) history.replaceState(null, '', '#/n/' + tgt.id); return node(tgt); }
    home();
  }
  window.addEventListener('hashchange', route);
  route();
  if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
})();
