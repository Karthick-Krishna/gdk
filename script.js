(function () {
  var WA_NUMBER = '919842762156';
  function waUrl(text) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }
  var inr = function (n) { return '₹' + n.toLocaleString('en-IN'); };

  /* ---------- Rasi chart ---------- */
  var rasis = [
    { en: 'Mesham', ta: 'மேஷம்', pos: [1, 2] },
    { en: 'Rishabam', ta: 'ரிஷபம்', pos: [1, 3] },
    { en: 'Mithunam', ta: 'மிதுனம்', pos: [1, 4] },
    { en: 'Kadagam', ta: 'கடகம்', pos: [2, 4] },
    { en: 'Simmam', ta: 'சிம்மம்', pos: [3, 4] },
    { en: 'Kanni', ta: 'கன்னி', pos: [4, 4] },
    { en: 'Thulam', ta: 'துலாம்', pos: [4, 3] },
    { en: 'Viruchigam', ta: 'விருச்சிகம்', pos: [4, 2] },
    { en: 'Dhanusu', ta: 'தனுசு', pos: [4, 1] },
    { en: 'Magaram', ta: 'மகரம்', pos: [3, 1] },
    { en: 'Kumbam', ta: 'கும்பம்', pos: [2, 1] },
    { en: 'Meenam', ta: 'மீனம்', pos: [1, 1] }
  ];
  var planets = { Thulam: 'Su Ve', Viruchigam: 'Me', Kadagam: 'Ju', Meenam: 'Sa', Kumbam: 'Ra', Simmam: 'Ke', Kanni: 'Ma', Dhanusu: 'Mo' };
  var palan = [
    'A good day to restart pending work. Speak calmly with elders at home; a delayed payment may come through.',
    'Steady progress at work. Avoid lending money today. Evening is favourable for family discussions.',
    'Travel or short trips bring useful contacts. Double-check documents before signing.',
    'Guru in your rasi supports learning and good decisions. Take care of digestion and sleep.',
    'Patience is needed in partnerships. Pray to Lord Murugan for clarity in a pending matter.',
    'Health improves gradually. A colleague may ask for help; offering it brings goodwill.',
    'Sun and Venus in your rasi bring recognition. Keep spending in check for the next few days.',
    'Quiet planning works better than quick action today. Good time for spiritual reading.',
    'Moon in your rasi lifts confidence. Students do well; start new study plans this week.',
    'Career matters move forward slowly but surely. Respect seniors and avoid arguments.',
    'Rahu in your rasi can bring sudden ideas. Think twice before big purchases.',
    'Sani in your rasi asks for discipline. Regular routine and service to elders bring relief.'
  ];
  var chart = document.getElementById('chart');
  rasis.forEach(function (r, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'cell';
    b.style.gridRow = r.pos[0];
    b.style.gridColumn = r.pos[1];
    b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
    b.setAttribute('aria-label', r.en + ' ' + (planets[r.en] ? '(planets: ' + planets[r.en] + ')' : ''));
    b.innerHTML = '<span><span class="tm">' + r.ta + '</span><br><span class="en">' + r.en.toUpperCase() + '</span></span><span class="pl">' + (planets[r.en] || '') + '</span>';
    b.addEventListener('click', function () { selectRasi(i); });
    chart.appendChild(b);
  });
  var mid = document.createElement('div');
  mid.className = 'mid';
  mid.innerHTML = '<b>Rasi</b><span id="chartDate"></span><span>Tap a rasi for today\'s palan</span>';
  chart.appendChild(mid);
  var today = new Date();
  document.getElementById('chartDate').textContent = today.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  function selectRasi(i) {
    chart.querySelectorAll('.cell').forEach(function (c, j) { c.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
    document.getElementById('palanTitle').textContent = rasis[i].en + ' · ' + rasis[i].ta;
    document.getElementById('palanText').textContent = palan[i];
  }
  selectRasi(0);

  /* ---------- Services ---------- */
  var services = [
    { id: 'jathagam', name: 'Horoscope reading', ta: 'ஜாதக பலன்', desc: 'Full chart study with current dasa-bhukti, strengths, challenges and remedies.', mins: 45, fee: 1500 },
    { id: 'porutham', name: 'Marriage matching', ta: 'திருமண பொருத்தம்', desc: 'Ten porutham check, dosha comparison and a clear yes / no with reasons.', mins: 30, fee: 1000 },
    { id: 'career', name: 'Career & finance', ta: 'தொழில் · நிதி', desc: 'Job change, business timing, property purchase and investment periods.', mins: 30, fee: 1000 },
    { id: 'muhurtham', name: 'Muhurtham fixing', ta: 'முகூர்த்தம்', desc: 'Auspicious date and time for marriage, griha pravesam, vehicle or business opening.', mins: 20, fee: 750 },
    { id: 'numerology', name: 'Numerology & name', ta: 'எண் கணிதம்', desc: 'Name and signature correction for a person or business, with spelling options.', mins: 30, fee: 800 },
    { id: 'vastu', name: 'Vastu consultation', ta: 'வாஸ்து', desc: 'Review of your house or plot plan with practical corrections. Share the floor plan after booking.', mins: 60, fee: 2500 }
  ];
  var svcGrid = document.getElementById('svcGrid');
  services.forEach(function (s) {
    var a = document.createElement('article');
    a.className = 'svc';
    a.innerHTML = '<h3>' + s.name + '</h3><span class="ta">' + s.ta + '</span><p>' + s.desc + '</p>' +
      '<div class="foot"><span class="price">' + inr(s.fee) + ' <small>· ' + s.mins + ' min</small></span><button type="button" class="btn btn-gold btn-sm">Book</button></div>';
    a.querySelector('button').addEventListener('click', function () {
      st.service = s.id; st.step = 2; render();
      document.getElementById('book').scrollIntoView();
    });
    svcGrid.appendChild(a);
  });

  /* ---------- Booking flow ---------- */
  var st = {
    step: 1,
    service: 'jathagam',
    date: null,
    slot: null,
    d: { name: '', phone: '', dob: '', tob: '', place: '', mode: 'Video call (Google Meet)', q: '' },
    error: '',
    lastWaUrl: ''
  };
  var pane = document.getElementById('pane');
  var stepsEl = document.getElementById('steps').children;
  var days = [];
  for (var k = 1; k <= 7; k++) {
    var dd = new Date(today);
    dd.setDate(today.getDate() + k);
    days.push(dd);
  }
  var weekdaySlots = ['6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM'];
  var sundaySlots = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM'];
  function getSlotsForDay(day) {
    return day && day.getDay() === 0 ? sundaySlots : weekdaySlots;
  }
  function booked(dayIdx, slotIdx) { return ((dayIdx * 7 + slotIdx * 3) % 5) === 0; }
  function svc() { return services.filter(function (s) { return s.id === st.service; })[0]; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function buildBookingMessage() {
    var s = svc();
    var gst = Math.round(s.fee * 0.18);
    var day = days[st.date];
    var slots = getSlotsForDay(day);
    var dateStr = day.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    var lines = [
      '*New Consultation Booking — Ganeshkumar Jothidam*',
      '',
      '*Service:* ' + s.name + ' (' + s.mins + ' min)',
      '*Date:* ' + dateStr,
      '*Time:* ' + slots[st.slot] + ' IST',
      '*Mode:* ' + st.d.mode,
      '',
      '*Client & Birth Details*',
      'Name: ' + st.d.name,
      'Phone / WhatsApp: ' + st.d.phone,
      'Date of Birth: ' + st.d.dob,
      'Time of Birth: ' + st.d.tob,
      'Place of Birth: ' + st.d.place,
      'Main Question: ' + (st.d.q.trim() ? st.d.q.trim() : 'Not specified'),
      '',
      '*Fee Summary*',
      'Consultation Fee: ' + inr(s.fee),
      'GST (18%): ' + inr(gst),
      'Total: ' + inr(s.fee + gst)
    ];
    return lines.join('\n');
  }

  function render() {
    for (var i = 0; i < stepsEl.length; i++) {
      var isCurrent = (i + 1 === st.step);
      stepsEl[i].className = isCurrent ? 'on' : (i + 1 < st.step ? 'done' : '');
      if (isCurrent) stepsEl[i].setAttribute('aria-current', 'step');
      else stepsEl[i].removeAttribute('aria-current');
    }
    if (st.step === 1) {
      pane.innerHTML = '<span class="lbl">Choose a service</span><div class="opts">' + services.map(function (s) {
        return '<label class="opt"><input type="radio" name="svc" id="svc-' + s.id + '" value="' + s.id + '"' + (s.id === st.service ? ' checked' : '') + '><span><b>' + s.name + '</b><small>' + s.mins + ' minutes</small></span><span class="price">' + inr(s.fee) + '</span></label>';
      }).join('') + '</div><div class="nav-row"><span></span><button class="btn btn-gold" id="next" type="button">Continue</button></div>';
      pane.querySelectorAll('input[name=svc]').forEach(function (r) { r.addEventListener('change', function () { st.service = r.value; }); });
      pane.querySelector('#next').onclick = function () { st.step = 2; render(); };
    } else if (st.step === 2) {
      if (st.date === null) st.date = 0;
      var activeDay = days[st.date];
      var slotTimes = getSlotsForDay(activeDay);
      pane.innerHTML = '<span class="lbl">Pick a date</span><div class="dates">' + days.map(function (d, i) {
        return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + (i === st.date) + '">' + d.toLocaleDateString('en-IN', { weekday: 'short' }) + '<small>' + d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + '</small></button>';
      }).join('') + '</div><span class="lbl">Pick a time (IST) — ' + (activeDay.getDay() === 0 ? 'Sunday 9:00 AM – 1:00 PM' : 'Mon–Sat 6:00 PM – 9:00 PM') + '</span><div class="slots">' + slotTimes.map(function (t, j) {
        var b = booked(st.date, j);
        return '<button type="button" class="slot" data-j="' + j + '" aria-pressed="' + (st.slot === j) + '"' + (b ? ' disabled aria-label="' + t + ' booked"' : '') + '>' + t + '</button>';
      }).join('') + '</div><p class="hint">Mon–Sat: 6:00 PM – 9:00 PM · Sun: 9:00 AM – 1:00 PM IST. Crossed-out times are already booked.</p>' +
        '<div class="nav-row"><button class="btn btn-line" id="back" type="button">Back</button><button class="btn btn-gold" id="next" type="button"' + (st.slot === null ? ' disabled' : '') + '>Continue</button></div>';
      pane.querySelectorAll('.chip').forEach(function (c) { c.onclick = function () { st.date = +c.dataset.i; st.slot = null; render(); }; });
      pane.querySelectorAll('.slot').forEach(function (s) { s.onclick = function () { st.slot = +s.dataset.j; render(); }; });
      pane.querySelector('#back').onclick = function () { st.step = 1; render(); };
      pane.querySelector('#next').onclick = function () { st.step = 3; render(); };
    } else if (st.step === 3) {
      var d = st.d;
      pane.innerHTML = '<form class="form" id="bform" novalidate>' +
        '<div class="field"><label for="f-name">Full name <span aria-hidden="true">*</span></label><input id="f-name" name="name" autocomplete="name" enterkeyhint="next" required value="' + esc(d.name) + '"></div>' +
        '<div class="field"><label for="f-phone">Phone / WhatsApp <span aria-hidden="true">*</span></label><input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" enterkeyhint="next" placeholder="+91 98XXX XXXXX" required value="' + esc(d.phone) + '"></div>' +
        '<div class="field"><label for="f-dob">Date of birth <span aria-hidden="true">*</span></label><input id="f-dob" name="dob" type="date" required value="' + esc(d.dob) + '"></div>' +
        '<div class="field"><label for="f-tob">Time of birth <span aria-hidden="true">*</span></label><input id="f-tob" name="tob" type="time" required value="' + esc(d.tob) + '"><span class="hint">As exact as possible</span></div>' +
        '<div class="field"><label for="f-place">Place of birth <span aria-hidden="true">*</span></label><input id="f-place" name="place" placeholder="Town, district, state" enterkeyhint="next" required value="' + esc(d.place) + '"></div>' +
        '<div class="field"><label for="f-mode">Consultation mode</label><select id="f-mode" name="mode">' + ['Video call (Google Meet)', 'Phone call', 'In person'].map(function (m) { return '<option' + (m === d.mode ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select></div>' +
        '<div class="field full"><label for="f-q">Your main question (optional)</label><textarea id="f-q" name="question" placeholder="For example: When is a good period for marriage?">' + esc(d.q) + '</textarea></div>' +
        (st.error ? '<p class="err full" id="formErr" role="alert">' + st.error + '</p>' : '') +
        '<div class="nav-row full"><button class="btn btn-line" id="back" type="button">Back</button><button class="btn btn-gold" type="submit">Review &amp; confirm</button></div></form>';
      var f = pane.querySelector('#bform');
      function read() {
        d.name = f.querySelector('#f-name').value.trim();
        d.phone = f.querySelector('#f-phone').value.trim();
        d.dob = f.querySelector('#f-dob').value;
        d.tob = f.querySelector('#f-tob').value;
        d.place = f.querySelector('#f-place').value.trim();
        d.mode = f.querySelector('#f-mode').value;
        d.q = f.querySelector('#f-q').value;
      }
      pane.querySelector('#back').onclick = function () { read(); st.error = ''; st.step = 2; render(); };
      f.addEventListener('submit', function (e) {
        e.preventDefault(); read();
        var miss = [];
        var firstBad = null;
        if (!d.name) { miss.push('name'); firstBad = firstBad || '#f-name'; }
        if (!d.phone) { miss.push('phone / WhatsApp number'); firstBad = firstBad || '#f-phone'; }
        if (!d.dob) { miss.push('date of birth'); firstBad = firstBad || '#f-dob'; }
        if (!d.tob) { miss.push('time of birth'); firstBad = firstBad || '#f-tob'; }
        if (!d.place) { miss.push('place of birth'); firstBad = firstBad || '#f-place'; }
        if (miss.length) {
          st.error = 'Please enter your ' + miss.join(', ') + ' to continue.';
          render();
          var el = pane.querySelector(firstBad);
          if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); }
          return;
        }
        st.error = ''; st.step = 4; render();
      });
    } else if (st.step === 4) {
      var s = svc(), gst = Math.round(s.fee * 0.18), day = days[st.date], slots4 = getSlotsForDay(day);
      pane.innerHTML = '<span class="lbl">Review your booking</span><div class="sum">' +
        '<div><span>Service</span><span>' + s.name + '</span></div>' +
        '<div><span>Date &amp; time</span><span>' + day.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) + ', ' + slots4[st.slot] + ' IST</span></div>' +
        '<div><span>Mode</span><span>' + esc(st.d.mode) + '</span></div>' +
        '<div><span>Name</span><span>' + esc(st.d.name) + '</span></div>' +
        '<div><span>Phone</span><span>' + esc(st.d.phone) + '</span></div>' +
        '<div><span>Birth details</span><span>' + esc(st.d.dob) + ' · ' + esc(st.d.tob) + ' · ' + esc(st.d.place) + '</span></div>' +
        '<div><span>Fee</span><span>' + inr(s.fee) + '</span></div>' +
        '<div><span>GST (18%)</span><span>' + inr(gst) + '</span></div>' +
        '<div class="tot"><span>Total</span><span>' + inr(s.fee + gst) + '</span></div></div>' +
        '<div class="paybox">' +
        '<p class="hint">Clicking below sends all your consultation and birth details directly to Ganeshkumar on WhatsApp (+91 98427 62156). <b>Ganeshkumar will contact you soon.</b></p></div>' +
        '<div class="nav-row"><button class="btn btn-line" id="back" type="button">Back</button><button class="btn btn-wa" id="pay" type="button">Book via WhatsApp</button></div>';
      pane.querySelector('#back').onclick = function () { st.step = 3; render(); };
      pane.querySelector('#pay').onclick = function () {
        st.lastWaUrl = waUrl(buildBookingMessage());
        window.open(st.lastWaUrl, '_blank', 'noopener');
        st.step = 5;
        render();
      };
    } else {
      var s2 = svc(), day2 = days[st.date], slots5 = getSlotsForDay(day2);
      for (var m = 0; m < stepsEl.length; m++) {
        stepsEl[m].className = 'done';
        stepsEl[m].removeAttribute('aria-current');
      }
      pane.innerHTML = '<div class="done-box"><div class="tick" aria-hidden="true">✓</div><h3>Booking sent to WhatsApp</h3>' +
        '<p>' + s2.name + ' on ' + day2.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) + ' at ' + slots5[st.slot] + ' IST.</p>' +
        '<p class="note"><b>Ganeshkumar will contact you soon</b> on your WhatsApp / phone number (' + esc(st.d.phone) + ') to confirm your slot. If WhatsApp did not open automatically, tap the button below.</p>' +
        '<div class="done-actions"><a class="btn btn-wa" href="' + esc(st.lastWaUrl) + '" target="_blank" rel="noopener noreferrer">Send Details on WhatsApp</a><button class="btn btn-line" id="again" type="button">Start another booking</button></div></div>';
      pane.querySelector('#again').onclick = function () { st = { step: 1, service: 'jathagam', date: null, slot: null, d: { name: '', phone: '', dob: '', tob: '', place: '', mode: 'Video call (Google Meet)', q: '' }, error: '', lastWaUrl: '' }; render(); };
    }
  }
  render();

  /* ---------- Reports + cart ---------- */
  var reports = [
    { id: 'year', tag: 'PDF · 25 pages', name: 'Yearly prediction 2027', desc: 'Month-by-month outlook for career, money, health and family, with good dates.', price: 499 },
    { id: 'match', tag: 'PDF · 15 pages', name: 'Marriage compatibility report', desc: 'Ten porutham, dosha check and guidance for both families.', price: 699 },
    { id: 'career', tag: 'PDF · 18 pages', name: 'Career & education report', desc: 'Suitable fields, favourable periods for jobs, study abroad and business.', price: 599 }
  ];
  var cart = [];
  var repGrid = document.getElementById('repGrid');
  reports.forEach(function (r) {
    var a = document.createElement('article');
    a.className = 'rep';
    a.innerHTML = '<span class="tag">' + r.tag + '</span><div><h3>' + r.name + '</h3><p style="margin-top:6px">' + r.desc + '</p></div>' +
      '<div class="foot"><span class="price">' + inr(r.price) + '</span><button type="button" class="btn btn-gold btn-sm">Book</button></div>';
    var btn = a.querySelector('button');
    btn.addEventListener('click', function () {
      if (cart.indexOf(r.id) === -1) cart.push(r.id);
      btn.textContent = 'Selected ✓';
      drawCart();
      openCart(true);
    });
    repGrid.appendChild(a);
  });
  var drawer = document.getElementById('drawer'), bg = document.getElementById('drawerBg');
  function drawCart() {
    document.getElementById('cartCount').textContent = cart.length;
    var items = document.getElementById('cartItems');
    var total = 0;
    items.innerHTML = cart.length ? '' : '<p class="hint" style="padding:12px 0">No reports selected yet. Tap Book on any report to add it.</p>';
    cart.forEach(function (id) {
      var r = reports.filter(function (x) { return x.id === id; })[0]; total += r.price;
      var row = document.createElement('div'); row.className = 'item';
      row.innerHTML = '<span>' + r.name + '</span><span class="price" style="font-size:1rem">' + inr(r.price) + '</span><button type="button">Remove</button>';
      row.querySelector('button').onclick = function () {
        cart = cart.filter(function (x) { return x !== id; });
        repGrid.querySelectorAll('.rep').forEach(function (el, i) { if (reports[i].id === id) el.querySelector('button').textContent = 'Book'; });
        drawCart();
      };
      items.appendChild(row);
    });
    document.getElementById('cartTotal').textContent = inr(total);
    document.getElementById('checkout').disabled = !cart.length;
    document.getElementById('checkoutMsg').textContent = '';
  }
  function openCart(o) { drawer.hidden = !o; bg.hidden = !o; }
  document.getElementById('cartBtn').onclick = function () { openCart(true); };
  document.getElementById('closeCart').onclick = function () { openCart(false); };
  bg.onclick = function () { openCart(false); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') openCart(false); });
  document.getElementById('checkout').onclick = function () {
    if (!cart.length) return;
    var total = 0;
    var itemsList = cart.map(function (id) {
      var r = reports.filter(function (x) { return x.id === id; })[0];
      total += r.price;
      return '• ' + r.name + ' (' + inr(r.price) + ')';
    });
    var msg = '*Report Booking — Ganeshkumar Jothidam*\n\n' + itemsList.join('\n') + '\n\n*Total:* ' + inr(total) + '\nPlease share birth details & delivery instructions.';
    window.open(waUrl(msg), '_blank', 'noopener');
    document.getElementById('checkoutMsg').textContent = 'Sent to WhatsApp (+91 98427 62156). Ganeshkumar will contact you soon.';
  };
  drawCart();

  /* ---------- Menu ---------- */
  var nav = document.getElementById('mainnav'), menuBtn = document.getElementById('menuBtn');
  var mq = window.matchMedia('(max-width: 900px)');
  function syncNav() { nav.hidden = mq.matches ? menuBtn.getAttribute('aria-expanded') !== 'true' : false; }
  menuBtn.onclick = function () { menuBtn.setAttribute('aria-expanded', menuBtn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'); syncNav(); };
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A' && mq.matches) { menuBtn.setAttribute('aria-expanded', 'false'); syncNav(); } });
  if (mq.addEventListener) mq.addEventListener('change', syncNav);
  syncNav();
})();
