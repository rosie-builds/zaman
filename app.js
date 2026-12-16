const D = window.DATA;
const fmt = n => n.toLocaleString('en-US');
const priceHTML = n => `<span class="price"><span class="num">${fmt(n)}</span><span class="cur">ج.م</span></span>`;
const S = (p, w = 1.7) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I = {
  search: S('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>'),
  cart: S('<path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
  heart: S('<path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9Z"/>'),
  home: S('<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),
  grid: S('<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>'),
  user: S('<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.6-3.4 3.4-5.2 7-5.2s6.4 1.8 7 5.2"/>'),
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.8l5.9-.8z"/></svg>',
  arrowL: S('<path d="M15 6l-6 6 6 6"/>', 2),
  arrowR: S('<path d="m9 6 6 6-6 6"/>', 2),
  shield: S('<path d="M12 3.5 19 6v6c0 4-3 6.6-7 8.5-4-1.9-7-4.5-7-8.5V6z"/><path d="m9 12 2 2 4-4"/>'),
  truck: S('<path d="M3 16V6h11v10"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/>'),
  clock: S('<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 1.8"/>'),
  card: S('<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>'),
  cash: S('<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/>'),
  bank: S('<path d="M3.5 10 12 4.5 20.5 10"/><path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 20.5h18"/>'),
  check: S('<path d="m5 12.5 4.5 4.5L19 7"/>', 2),
  swap: S('<path d="M4 8h13l-3-3M20 16H7l3 3"/>', 1.8),
  pin: S('<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>'),
  cell: '<svg viewBox="0 0 18 12" width="16" height="11" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>',
  wifi: '<svg viewBox="0 0 20 14" width="15" height="11" fill="currentColor"><path d="M10 12.6 7.6 10a3.4 3.4 0 0 1 4.8 0zM5.2 7.6 3.6 6a9 9 0 0 1 12.8 0l-1.6 1.6a6.7 6.7 0 0 0-9.6 0zM2 4.4 0 2.6a13.6 13.6 0 0 1 20 0l-2 1.8A11 11 0 0 0 2 4.4z"/></svg>',
  batt: '<svg viewBox="0 0 26 12" width="24" height="11"><rect x="0.5" y="0.5" width="21" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor"/><path d="M23 4.2v3.6c1.2-.3 1.7-1 1.7-1.8s-.5-1.5-1.7-1.8z" fill="currentColor" opacity=".5"/></svg>'
};
const statusBar = () => `<div class="status"><span>9:41</span><span class="icons">${I.cell}${I.wifi}${I.batt}</span></div>`;
const tabbar = a => `<div class="tabbar">
  <div class="tab ${a === 'home' ? 'on' : ''}">${I.home}<span>الرئيسية</span>${a === 'home' ? '<span class="dot"></span>' : ''}</div>
  <div class="tab ${a === 'brands' ? 'on' : ''}">${I.grid}<span>البراندات</span>${a === 'brands' ? '<span class="dot"></span>' : ''}</div>
  <div class="tab">${I.search}<span>بحث</span></div>
  <div class="tab">${I.heart}<span>المفضلة</span></div>
  <div class="tab">${I.user}<span>حسابي</span></div>
</div>`;
const topbar = () => `<div class="top">
  <div class="brand"><div class="logo">ز</div><div><div class="mark">زمن</div><div class="sub">ساعات أصلية بضمان</div></div></div>
  <div class="top-actions"><div class="icon-btn">${I.search}</div><div class="icon-btn">${I.cart}<span class="badge">2</span></div></div>
</div>`;
const card = p => `<div class="card">
  <div class="ph"><img src="${p.img}">${p.tag ? `<span class="tag ${p.old ? 'sale' : ''}">${p.tag}</span>` : ''}<span class="fav">${I.heart}</span></div>
  <div class="nm">${p.name}</div>
  <div class="prow">${priceHTML(p.price)}<span class="rate">${I.star}${p.rating}</span></div>
</div>`;
const screens = {};

screens.home = () => {
  const nw = D.products.slice(0, 6);
  return `<div id="app">${statusBar()}${topbar()}
  <div class="hero">
    <img src="${D.im('watch_on_hand_suit', 0)}"><div class="grad"></div>
    <div class="body">
      <span class="eyebrow">ضمان دولي ٥ سنين</span>
      <h1>ساعة تليق<br>بكل مناسبة</h1>
      <span class="cta">تسوّق الآن ${I.arrowL}</span>
    </div>
  </div>
  <div class="cats">
    ${D.CATS.map(c => `<div class="cat"><div class="ph"><img src="${D.im(c.folder, c.i)}"></div><b>${c.ar}</b><small>${D.products.filter(p => p.cat === c.id).length} ساعة</small></div>`).join('')}
  </div>
  <div class="sec"><h2>تسوّق بالبراند</h2><span class="more">كل البراندات ${I.arrowL}</span></div>
  <div class="bstrip">${D.BR.slice(0, 6).map(b => `<span class="bchip">${b.en}</span>`).join('')}</div>
  <div class="sec"><h2>وصل حديثاً</h2><span class="more">${D.products.length} ساعة ${I.arrowL}</span></div>
  <div class="hscroll">${nw.map(p => card(p)).join('')}</div>
  <div style="height:96px"></div>
  ${tabbar('home')}</div>`;
};

screens.brands = () => `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:6px">
    <div class="icon-btn">${I.arrowR}</div>
    <div class="mark" style="font-size:18px">كل البراندات</div>
    <div class="top-actions"><div class="icon-btn">${I.search}</div></div>
  </div>
  <div style="padding:6px 20px 0"><div class="row" style="border:none;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:11px 14px;box-shadow:var(--shadow-sm)">${I.search}<span style="color:var(--muted)">دوّر على براند أو موديل</span></div></div>
  <div class="grid" style="padding-top:12px">
    ${D.BR.map(b => `<div style="background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:14px 12px;box-shadow:var(--shadow-sm)">
      <div style="font-size:12.5px;font-weight:700;letter-spacing:.6px">${b.en}</div>
      <div style="font-size:10.5px;color:var(--muted);margin-top:2px">${b.ar}</div>
      <div style="font-size:10px;color:var(--gold);font-weight:600;margin-top:8px">${D.products.filter(p => p.brand === b.id).length} موديل ${I.arrowL.replace('<svg', '<svg style="width:10px;height:10px;vertical-align:-1px"')}</div>
    </div>`).join('')}
  </div>
  ${tabbar('brands')}</div>`;

screens.list = () => {
  const items = D.products.filter(p => p.price >= 5000 && p.price < 15000);
  return `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:2px">
    <div class="icon-btn">${I.arrowR}</div>
    <div><div class="mark" style="font-size:17px">ساعات رجالي</div><div class="sub">${items.length} موديل في المدى ده</div></div>
    <div class="top-actions"><div class="icon-btn">${I.swap}</div></div>
  </div>
  <div class="chips"><span class="chip on">كل البراندات</span><span class="chip">ROLEX</span><span class="chip">SEIKO</span><span class="chip">CASIO</span><span class="chip">TISSOT</span></div>
  <div class="chips"><span class="chip gold">تحت 5 آلاف</span><span class="chip on">من 5 لـ 15 ألف</span><span class="chip">من 15 لـ 30 ألف</span><span class="chip">فوق 30 ألف</span></div>
  <div class="chips"><span class="chip on">الأكثر مبيعاً</span><span class="chip">الأحدث</span><span class="chip">السعر: الأقل</span><span class="chip">التقييم</span></div>
  <div class="grid" style="padding-top:12px">${items.slice(0, 6).map(p => card(p)).join('')}</div>
  ${tabbar('')}</div>`;
};

screens.product = () => {
  const p = D.products[2];
  return `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:4px">
    <div class="icon-btn">${I.arrowR}</div>
    <div class="top-actions"><div class="icon-btn">${I.heart}</div><div class="icon-btn">${I.cart}<span class="badge">2</span></div></div>
  </div>
  <div style="margin:0 20px;height:300px;border-radius:24px;overflow:hidden;position:relative;background:#efeae0;box-shadow:var(--shadow)">
    <img src="${p.img}" style="width:100%;height:100%;object-fit:cover">
    <span class="tag sale" style="top:12px;right:12px;font-size:10px;padding:5px 9px">خصم ١٣٪</span>
    <div style="position:absolute;bottom:12px;left:50%;transform:translateX(-50%);display:flex;gap:5px">
      <span style="width:16px;height:4px;border-radius:2px;background:#fff"></span>
      <span style="width:5px;height:4px;border-radius:2px;background:rgba(255,255,255,.55)"></span>
      <span style="width:5px;height:4px;border-radius:2px;background:rgba(255,255,255,.55)"></span>
    </div>
  </div>
  <div style="padding:14px 20px 0">
    <div style="display:flex;align-items:center;justify-content:space-between">
      <span style="font-size:10px;font-weight:700;letter-spacing:1px;color:var(--gold)">${p.brandEn}</span>
      <span class="rate">${I.star}${p.rating} <span style="color:var(--muted)">(${p.reviews})</span></span>
    </div>
    <div style="font-size:17px;font-weight:700;margin-top:5px">${p.name} — ${p.brandAr}</div>
    <div style="display:flex;align-items:center;gap:9px;margin-top:9px">
      ${priceHTML(p.price).replace('class="num"', 'class="num" style="font-size:21px"')}
      <span style="font-size:12px;color:var(--muted);text-decoration:line-through">${fmt(p.old)} ج.م</span>
      <span style="font-size:10px;font-weight:700;color:#8d6b3a;background:var(--gold-soft);padding:4px 8px;border-radius:8px">وفّر ${fmt(p.old - p.price)} ج.م</span>
    </div>
  </div>
  <div class="rows" style="margin-top:12px">
    <div class="row">${I.clock}<span>الحركة: <b>${p.mv}</b></span><span style="margin-right:auto;color:var(--muted)">${p.size} مم</span></div>
    <div class="row">${I.shield}<span>زجاج سافير ومقاومة ماء <b>١٠٠ متر</b></span></div>
    <div class="row">${I.check}<span>ضمان دولي <b>٥ سنين</b> + علبة أصلية</span></div>
  </div>
  <div class="bar">
    <div class="btn ghost">${I.heart}</div>
    <div class="btn">أضف للسلة</div>
  </div></div>`;
};

screens.cart = () => {
  const a = D.products[2], b = D.products[8];
  const sub = a.price + b.price, disc = Math.round(sub * .1);
  return `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:6px">
    <div class="icon-btn">${I.arrowR}</div>
    <div><div class="mark" style="font-size:18px">سلة المشتريات</div><div class="sub">٢ ساعة</div></div>
    <div style="width:38px"></div>
  </div>
  <div style="padding:0 20px">
    ${[a, b].map(p => `<div style="display:flex;gap:12px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:10px;margin-bottom:10px;box-shadow:var(--shadow-sm)">
      <div style="width:74px;height:74px;border-radius:12px;overflow:hidden;background:#efeae0;flex:0 0 auto"><img src="${p.img}" style="width:100%;height:100%;object-fit:cover"></div>
      <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between">
        <div style="font-size:12px;font-weight:600;line-height:1.4">${p.name}</div>
        <div style="font-size:9.5px;color:var(--muted);margin-top:2px">${p.brandAr} · ${p.size} مم</div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px">
          ${priceHTML(p.price)}
          <span style="display:flex;align-items:center;gap:10px;background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:4px 9px;font-size:12px;font-weight:700">
            <span>−</span><span>1</span><span>+</span>
          </span>
        </div>
      </div>
    </div>`).join('')}
    <div style="display:flex;gap:9px;align-items:center;background:var(--surface);border:1px dashed #d9cdb8;border-radius:14px;padding:11px 13px">
      <span class="cico">${I.card}</span><span style="font-size:11px;color:var(--muted);flex:1">كود الخصم</span><span style="font-size:11px;font-weight:700;color:var(--gold)">ZAMAN10</span><span style="font-size:10.5px;font-weight:700;background:var(--dark);color:#fff;padding:6px 11px;border-radius:9px">تطبيق</span>
    </div>
    <div style="background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:4px 14px;margin-top:11px;box-shadow:var(--shadow-sm)">
      <div class="row" style="border-bottom:1px solid #f2eee6"><span>المجموع الفرعي</span><b style="margin-right:auto">${fmt(sub)} ج.م</b></div>
      <div class="row" style="border-bottom:1px solid #f2eee6"><span>خصم ZAMAN10</span><b style="margin-right:auto;color:#2f7a52">− ${fmt(disc)} ج.م</b></div>
      <div class="row"><span>الشحن</span><b style="margin-right:auto">مجاني</b></div>
      <div class="row" style="border-top:1px solid #f2eee6"><span style="font-size:13px;font-weight:700;color:var(--ink)">الإجمالي</span><b style="margin-right:auto;font-size:14px">${fmt(sub - disc)} ج.م</b></div>
    </div>
  </div>
  <div class="bar"><div class="btn">إتمام الشراء · ${fmt(sub - disc)} ج.م</div></div></div>`;
};

screens.checkout = () => {
  const a = D.products[2], b = D.products[8];
  const sub = a.price + b.price, disc = Math.round(sub * .1), tot = sub - disc;
  return `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:6px">
    <div class="icon-btn">${I.arrowR}</div>
    <div class="mark" style="font-size:18px">إتمام الطلب</div>
    <div style="width:38px"></div>
  </div>
  <div style="padding:0 20px">
    <div style="background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px 14px;box-shadow:var(--shadow-sm);display:flex;gap:11px;align-items:flex-start">
      ${I.pin.replace('<svg', '<svg style="width:17px;height:17px;color:var(--gold);margin-top:2px"')}
      <div style="flex:1">
        <div style="font-size:11.5px;font-weight:700">محمد سعيد</div>
        <div style="font-size:10.5px;color:var(--muted);margin-top:2px">شارع ٩، المعادي، القاهرة · 010 2345 6789</div>
      </div>
      <span style="font-size:10.5px;font-weight:600;color:var(--gold)">تعديل</span>
    </div>
    <div style="display:flex;gap:9px;margin-top:10px">
      <div style="flex:1;border:1.5px solid var(--ink);border-radius:14px;padding:9px;text-align:center;background:var(--surface)">
        <div style="font-size:10px;color:var(--muted)">توصيل</div><div style="font-size:11.5px;font-weight:700;margin-top:2px">بكرة · ٤ – ٧ م</div>
      </div>
      <div style="flex:1;border:1px solid var(--line);border-radius:14px;padding:9px;text-align:center;background:var(--surface)">
        <div style="font-size:10px;color:var(--muted)">استلام</div><div style="font-size:11.5px;font-weight:700;margin-top:2px">من الفرع · مجاناً</div>
      </div>
    </div>
    <div class="sec" style="padding:13px 0 8px"><h2 style="font-size:12.5px">طريقة الدفع</h2></div>
    <div style="display:flex;gap:9px">
      ${[['card', 'بطاقة بنكية'], ['cash', 'عند الاستلام'], ['bank', 'تحويل بنكي']].map(([ic, lb], i) => `<div style="flex:1;border:${i === 0 ? '1.5px solid var(--ink)' : '1px solid var(--line)'};border-radius:14px;padding:10px 6px;text-align:center;background:var(--surface)">
        <div style="display:flex;justify-content:center">${I[ic].replace('<svg', '<svg style="width:17px;height:17px;color:' + (i === 0 ? 'var(--gold)' : 'var(--ink-2)') + '"')}</div>
        <div style="font-size:9.5px;margin-top:5px;color:var(--ink-2)">${lb}</div></div>`).join('')}
    </div>
    <div style="background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:4px 14px;margin-top:11px;box-shadow:var(--shadow-sm)">
      <div class="row" style="border-bottom:1px solid #f2eee6"><span>٢ ساعة</span><b style="margin-right:auto">${fmt(sub)} ج.م</b></div>
      <div class="row" style="border-bottom:1px solid #f2eee6"><span>خصم ZAMAN10</span><b style="margin-right:auto;color:#2f7a52">− ${fmt(disc)} ج.م</b></div>
      <div class="row" style="border-bottom:1px solid #f2eee6"><span>الشحن</span><b style="margin-right:auto">مجاني</b></div>
      <div class="row"><span style="font-size:13px;font-weight:700;color:var(--ink)">الإجمالي</span><b style="margin-right:auto;font-size:14px">${fmt(tot)} ج.م</b></div>
    </div>
    <div class="rows" style="margin:11px 0 0">
      <div class="row">${I.shield}<span>ضمان دولي <b>٥ سنين</b> مع كل ساعة</span></div>
    </div>
  </div>
  <div class="bar"><div class="btn">تأكيد الطلب ${I.check}</div></div></div>`;
};

const q = new URLSearchParams(location.search).get('s') || 'home';
document.getElementById('app').outerHTML = screens[q]();
