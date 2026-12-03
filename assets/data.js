/* Mary Skin Room — shared content for all three versions (KU / AR / EN) */
window.MSR = (() => {
  const WA = '9647500323322';
  const IG = 'mary_skin_room_';
  const IMG = p => (window.MSR_BASE || '../assets/') + 'img/' + p + '.jpg';

  /* The mark: an arched doorway (the "room") holding a cut diamond whose crown facets draw an M */
  const mark = (cls = '') => `<svg class="${cls}" viewBox="0 0 120 160" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <path d="M12 156V62a48 48 0 0 1 96 0v94" stroke-width="3.2"/>
    <path d="M20 156V64a40 40 0 0 1 80 0v92" stroke-width="1.2" opacity=".55"/>
    <path d="M39 72h42l15 18-36 46-36-46z" stroke-width="3"/>
    <path d="M24 90h72M39 72l11 18 10-16 10 16 11-18M50 90l10 46 10-46" stroke-width="2"/>
    <path d="M80 34l1.8 5.4L87 41l-5.2 1.8L80 48l-1.8-5.2L73 41l5.2-1.6z" fill="currentColor" stroke="none"/>
  </svg>`;

  const services = [
    { id:'hydra', img:'hydra-woman', tags:['dull','pores','acne','dry'],
      t:{ku:'هایدروفەیشیاڵ',ar:'الهيدرافيشل',en:'HydraFacial'},
      d:{ku:'پاککردنەوەی قووڵ، ئاوپێدان و درەوشانەوەی سروشتیی پێست، بە شێوەیەکی نەرم و بێ ئازار و بێ ماوەی پشوو.',
         ar:'تنظيف عميق وترطيب وإشراقة طبيعية للبشرة، بطريقة لطيفة وبدون ألم وبدون فترة نقاهة.',
         en:'Deep cleansing, hydration and a natural glow — gentle, almost painless, with no downtime.'},
      p:{ku:['پاککردنەوەی کونەکانی پێست','لابردنی خانە مردووەکان','ئاوپێدانی قووڵ','ڕووناکی و درەوشانەوە'],
         ar:['تنظيف المسام بعمق','إزالة الخلايا الميتة','ترطيب عميق','نضارة وإشراق'],
         en:['Pores cleaned out','Dead cells lifted','Deep hydration','Brighter, glowing skin']}},
    { id:'diamond', img:'foam-cleanse', tags:['pores','dull'],
      t:{ku:'پاککردنەوەی قووڵ بە دایمۆند',ar:'تنظيف عميق بجهاز الدايموند',en:'Diamond deep cleansing'},
      d:{ku:'بە ئامێری دایمۆند خانە مردووەکان لادەبرێن، مەسامەکان بە قووڵی پاک دەکرێنەوە و نەرمی و درەوشانەوەی پێست دەگەڕێتەوە.',
         ar:'إزالة خلايا الجلد الميتة بجهاز الدايموند وتنظيف المسام بعمق واستعادة نعومة البشرة وإشراقتها.',
         en:'Diamond-tip exfoliation that clears dead cells, deep-cleans pores and brings back softness and shine.'},
      p:{ku:['کەمکردنەوەی چەوری زیادە','کەمکردنەوەی نوکتە ڕەش','تازەبوونی ڕووخسار'],
         ar:['تقليل الدهون الزائدة','تقليل الرؤوس السوداء','تجديد ونضارة الوجه'],
         en:['Less excess oil','Fewer blackheads','A refreshed complexion']}},
    { id:'pen', img:'dermapen-man', tags:['acne','aging','pores'],
      t:{ku:'مزۆنیدلینگ (دێرماپێن)',ar:'الديرمابن (مايكرونيدلينغ)',en:'Dermapen microneedling'},
      d:{ku:'گەنجکردنەوەی پێست، کەمکردنەوەی شوێنی جۆش و لک، ڕووناککردنەوە و شەفافکردنی پێست، هەروەها هاندانی گەشەی قژ.',
         ar:'تجديد شباب البشرة، تقليل آثار الحبوب والندوب، تفتيح البشرة، وتحفيز نمو الشعر.',
         en:'Renews the skin, softens acne marks and scars, brightens — and can also stimulate hair growth.'},
      p:{ku:['شوێنی جۆش و لک','گەنجکردنەوە','گەشەی قژ'],ar:['آثار الحبوب','تجديد الشباب','نمو الشعر'],en:['Acne marks','Rejuvenation','Hair growth']}},
    { id:'meso', img:'meso-vial', tags:['dry','aging','pigment'],
      t:{ku:'مێزۆتێراپی',ar:'الميزوثيرابي',en:'Mesotherapy'},
      d:{ku:'ڤیتامین و سیرۆمی تایبەت دەگەیەنرێتە ناو پێست بۆ خۆراکپێدان، ئاوپێدان و ڕووناکییەکی تازە.',
         ar:'إيصال الفيتامينات والسيرومات إلى داخل البشرة لتغذيتها وترطيبها ومنحها إشراقة جديدة.',
         en:'Vitamins and serums delivered into the skin to nourish, hydrate and revive its glow.'},
      p:{ku:['خۆراکپێدانی پێست','ئاوپێدان','ڕووناکی'],ar:['تغذية البشرة','ترطيب','إشراق'],en:['Nourishment','Hydration','Radiance']}},
    { id:'plasma', img:'tray-serums', tags:['aging'],
      t:{ku:'پلازما لیفت',ar:'بلازما لفت',en:'Plasma lift'},
      d:{ku:'بۆ توندکردنەوە و تازەکردنەوەی پێست و کەمکردنەوەی هێڵە باریکەکان.',
         ar:'لشد البشرة وتجديدها وتقليل الخطوط الدقيقة.',
         en:'Tightens and refreshes the skin and softens fine lines.'},
      p:{ku:['توندکردنەوە','هێڵە باریکەکان'],ar:['شد البشرة','الخطوط الدقيقة'],en:['Firming','Fine lines']}},
    { id:'glass', img:'glass-skin-face', tags:['dry','dull'],
      t:{ku:'پێستی کۆری و Glass Skin',ar:'العناية الكورية و Glass Skin',en:'Korean care & Glass Skin'},
      d:{ku:'چاودێرییەکی تایبەت بە چەند قۆناغێک بۆ پێستێکی پاک، ئاودار و شەفاف وەک شووشە.',
         ar:'عناية خاصة على مراحل لبشرة نقية ورطبة وشفافة كالزجاج.',
         en:'A layered, Korean-style ritual for clear, deeply hydrated, glass-like skin.'},
      p:{ku:['ئاوپێدانی چەند قۆناغ','شەفافی'],ar:['ترطيب متعدد المراحل','شفافية'],en:['Layered hydration','Clarity']}},
    { id:'white', img:'hydra-tip-man', tags:['pigment','dull'],
      t:{ku:'سپیکردنەوەی پێست — ژن و پیاو',ar:'تفتيح البشرة — للنساء والرجال',en:'Skin brightening — women & men'},
      d:{ku:'ڕووناککردنەوەی ڕەنگی پێست و کەمکردنەوەی پەڵە و ناڕێکیی ڕەنگ، بۆ هەردوو ڕەگەز.',
         ar:'تفتيح لون البشرة وتقليل التصبغات وعدم توحد اللون، للجنسين.',
         en:'Evens and brightens tone and fades pigmentation — for both women and men.'},
      p:{ku:['پەڵە و ناڕێکی ڕەنگ','بۆ پیاوانیش'],ar:['التصبغات','للرجال أيضاً'],en:['Pigmentation','Men welcome']}},
    { id:'led', img:'led-mask-room', tags:['acne','aging'],
      t:{ku:'تیشکی LED',ar:'العلاج بضوء LED',en:'LED light therapy'},
      d:{ku:'تیشکی سوور بۆ نوێکردنەوەی خانەکان، تیشکی شین بۆ جۆش. بەشێکە لە زۆربەی سێشنەکان.',
         ar:'الضوء الأحمر لتجديد الخلايا والأزرق لحب الشباب، ضمن معظم الجلسات.',
         en:'Red light for renewal, blue light for breakouts — a calm finish to most sessions.'},
      p:{ku:['سوور: نوێبوونەوە','شین: جۆش'],ar:['أحمر: تجديد','أزرق: حبوب'],en:['Red: renewal','Blue: breakouts']}}
  ];

  const concerns = [
    {id:'acne', t:{ku:'جۆش و شوێنی جۆش',ar:'حب الشباب وآثاره',en:'Acne & marks'}},
    {id:'pigment', t:{ku:'پەڵە و ناڕێکیی ڕەنگ',ar:'تصبغات وعدم توحد اللون',en:'Pigmentation'}},
    {id:'dull', t:{ku:'پێستی کز و بێ درەوشانەوە',ar:'بشرة باهتة',en:'Dull skin'}},
    {id:'pores', t:{ku:'مەسامی فراوان و نوکتە ڕەش',ar:'مسام واسعة ورؤوس سوداء',en:'Pores & blackheads'}},
    {id:'dry', t:{ku:'وشکی و کەم ئاوی',ar:'جفاف',en:'Dryness'}},
    {id:'aging', t:{ku:'هێڵ و شلبوونی پێست',ar:'خطوط وترهل',en:'Fine lines'}}
  ];

  const results = [
    {k:'ba-acne', t:{ku:'جۆشی چالاک ← پێستی ئارام',ar:'حبوب نشطة ← بشرة هادئة',en:'Active acne → calm skin'}},
    {k:'ba-pigment', t:{ku:'پەڵە ← ڕەنگی یەکسان',ar:'تصبغات ← لون موحد',en:'Pigment → even tone'}},
    {k:'ba-texture', t:{ku:'ڕووکاری پێست، دوای سێشن',ar:'ملمس البشرة بعد الجلسة',en:'Texture, right after a session'}}
  ];

  const gallery = ['mary-at-work','work-red-led','blue-led-globes','work-hydra-man','mask-brush','charcoal-mask','peel-man','dermapen-hand','products-gigi','after-glow','work-led-pink','pen-pose'];

  const ui = {
    ku:{ name:'ماری سکین ڕووم', by:'دایمۆند سکین — لەلایەن مریەم', nav:['خزمەتگوزارییەکان','ئەنجامەکان','دەربارە','نۆرە'],
      book:'نۆرە بگرە', wa:'واتساپ', city:'دریم سیتی، هەولێر', unisex:'چارەسەری ڕووخسار بۆ ژن و پیاو',
      hello:'سڵاو خۆشەویستان، من ماری‌م، پسپۆری پێست.', quality:'هەموو کارەکان بە ماددەی کوالێتی.',
      form:{name:'ناوت',svc:'خزمەتگوزاری',day:'ڕۆژی گونجاو',note:'تێبینی (جۆری پێست، پرسیار…)',send:'ناردن بە واتساپ',any:'نازانم — ماری ڕێنماییم بکات'},
      days:['شەممە','یەکشەممە','دووشەممە','سێشەممە','چوارشەممە','پێنجشەممە','هەینی'],
      price:'نرخەکان لە واتساپ', sample:'نموونەیە — زانیارییەکان لەگەڵ ماری پشتڕاست دەکرێنەوە', before:'پێش', after:'دوای',
      msg:'سڵاو ماری، دەمەوێت نۆرە بگرم'},
    ar:{ name:'ماري سكين روم', by:'دايموند سكين — بواسطة مريم', nav:['الخدمات','النتائج','من أنا','الحجز'],
      book:'احجزي موعدك', wa:'واتساب', city:'دريم سيتي، أربيل', unisex:'علاجات للوجه للنساء والرجال',
      hello:'أهلاً أحبائي، أنا ماري، أخصائية العناية بالبشرة.', quality:'جميع الأعمال بمواد عالية الجودة.',
      form:{name:'الاسم',svc:'الخدمة',day:'اليوم المناسب',note:'ملاحظة (نوع البشرة، سؤال…)',send:'إرسال عبر واتساب',any:'لا أعرف — أريد نصيحة ماري'},
      days:['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'],
      price:'الأسعار عبر الواتساب', sample:'نسخة تجريبية — تُؤكَّد المعلومات مع ماري', before:'قبل', after:'بعد',
      msg:'مرحباً ماري، أريد حجز موعد'},
    en:{ name:'Mary Skin Room', by:'Diamond Skin — by Maryam', nav:['Treatments','Results','About','Book'],
      book:'Book a visit', wa:'WhatsApp', city:'Dream City, Erbil', unisex:'Unisex facial treatments',
      hello:'Hello lovely ones — I’m Mary, skin specialist.', quality:'Every treatment with quality products.',
      form:{name:'Your name',svc:'Treatment',day:'Preferred day',note:'Note (skin type, questions…)',send:'Send on WhatsApp',any:'Not sure — Mary can advise'},
      days:['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'],
      price:'Prices on WhatsApp', sample:'Sample site — details to be confirmed with Mary', before:'Before', after:'After',
      msg:'Hello Mary, I would like to book'}
  };

  let lang = 'ku';
  try { lang = localStorage.getItem('msr-lang') || 'ku'; } catch (e) {}
  const listeners = [];
  const setLang = l => {
    lang = l; try { localStorage.setItem('msr-lang', l); } catch (e) {}
    document.documentElement.lang = l === 'ku' ? 'ckb' : l;
    document.documentElement.dir = l === 'en' ? 'ltr' : 'rtl';
    document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
    listeners.forEach(f => f(l));
  };
  const onLang = f => listeners.push(f);
  const T = o => (o && (o[lang] ?? o.en)) ?? '';
  const num = n => lang === 'en' ? String(n) : String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const waLink = (parts = []) => 'https://wa.me/' + WA + '?text=' + encodeURIComponent([ui[lang].msg, ...parts].filter(Boolean).join('\n'));

  /* Wire a booking form: inputs #bName #bSvc #bDay #bNote and link #bSend */
  const bindBooking = root => {
    const q = s => root.querySelector(s);
    const upd = () => {
      const svc = services.find(s => s.id === q('#bSvc').value);
      q('#bSend').href = waLink([
        q('#bName').value && (ui[lang].form.name + ': ' + q('#bName').value),
        ui[lang].form.svc + ': ' + (svc ? T(svc.t) : ui[lang].form.any),
        q('#bDay').value && (ui[lang].form.day + ': ' + q('#bDay').value),
        q('#bNote').value]);
    };
    const fill = () => {
      const keep = q('#bSvc').value;
      q('#bSvc').innerHTML = `<option value="">${esc(ui[lang].form.any)}</option>` + services.map(s => `<option value="${s.id}">${esc(T(s.t))}</option>`).join('');
      q('#bSvc').value = keep;
      q('#bDay').innerHTML = `<option value="">—</option>` + ui[lang].days.map(d => `<option>${esc(d)}</option>`).join('');
      upd();
    };
    root.addEventListener('input', upd); root.addEventListener('change', upd);
    onLang(fill); fill();
    return { choose: id => { q('#bSvc').value = id; upd(); } };
  };

  /* Drag-to-compare slider: element with .ba containing two imgs; sets --x */
  const bindCompare = el => {
    const set = x => { const r = el.getBoundingClientRect(); const p = Math.min(100, Math.max(0, (x - r.left) / r.width * 100)); el.style.setProperty('--x', p + '%'); };
    let down = false;
    el.addEventListener('pointerdown', e => { down = true; el.setPointerCapture(e.pointerId); set(e.clientX); });
    el.addEventListener('pointermove', e => down && set(e.clientX));
    el.addEventListener('pointerup', () => down = false);
    el.addEventListener('keydown', e => { const v = parseFloat(getComputedStyle(el).getPropertyValue('--x')) || 50; if (e.key === 'ArrowLeft') el.style.setProperty('--x', Math.max(0, v - 5) + '%'); if (e.key === 'ArrowRight') el.style.setProperty('--x', Math.min(100, v + 5) + '%'); });
  };

  const reveal = () => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll('.rv:not(.in)').forEach(n => io.observe(n));
  };

  return { WA, IG, IMG, mark, num, services, concerns, results, gallery, ui, setLang, onLang, T, esc, waLink, bindBooking, bindCompare, reveal, get lang() { return lang; } };
})();
