/* ============================================
   TMC 2026 - Main JavaScript
   Modern interactions & micro-animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Mobile Nav ---- */
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.nav-mobile');
  const overlay = document.querySelector('.nav-overlay');

  const closeNav = () => {
    toggle?.classList.remove('active');
    mobileNav?.classList.remove('open');
    overlay?.classList.remove('show');
    document.body.style.overflow = '';
  };

  toggle?.addEventListener('click', () => {
    const open = mobileNav?.classList.contains('open');
    if (open) { closeNav(); }
    else {
      toggle.classList.add('active');
      mobileNav?.classList.add('open');
      overlay?.classList.add('show');
      document.body.style.overflow = 'hidden';
    }
  });

  overlay?.addEventListener('click', closeNav);
  mobileNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

  /* ---- Header scroll ---- */
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ---- Scroll Reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  /* ---- FAQ Accordion ---- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item.active').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });

  /* ---- Smooth scroll anchors ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = (header?.offsetHeight || 72) + 20;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      }
    });
  });

  /* ---- Calendar ---- */
  const calBody = document.getElementById('calendar-body');
  const calLabel = document.getElementById('calendar-month-label');
  const prevBtn = document.getElementById('prev-month');
  const nextBtn = document.getElementById('next-month');

  if (calBody) {
    const now = new Date();
    let cMonth = now.getMonth();
    let cYear = now.getFullYear();

    const events = [
      { date: '2026-02-14', title: 'ママ・マルシェ', venue: '烏山区民センター' },
      { date: '2026-02-15', title: 'フリーマーケット', venue: '世田谷公園' },
      { date: '2026-02-21', title: 'ハンドメイド', venue: '南大沢駅前' },
      { date: '2026-02-22', title: 'フリーマーケット', venue: '駒沢公園' },
      { date: '2026-02-28', title: 'キッズフリマ', venue: '光が丘公園' },
      { date: '2026-03-01', title: 'フリーマーケット', venue: '新宿中央公園' },
      { date: '2026-03-07', title: 'ママ・マルシェ', venue: '調布駅前広場' },
      { date: '2026-03-08', title: 'ハンドメイド', venue: 'アリオ橋本' },
      { date: '2026-03-14', title: 'フリーマーケット', venue: '小金井公園' },
      { date: '2026-03-15', title: 'フリーマーケット', venue: '多摩センター' },
      { date: '2026-03-21', title: 'マルシェ', venue: '象の鼻パーク' },
      { date: '2026-03-22', title: 'キッズフリマ', venue: 'クロスガーデン多摩' },
      { date: '2026-03-28', title: 'フリーマーケット', venue: 'さいたま新都心' },
      { date: '2026-03-29', title: 'ハンドメイド', venue: 'フレンテ笹塚' },
    ];

    function render() {
      const first = new Date(cYear, cMonth, 1);
      const last = new Date(cYear, cMonth + 1, 0);
      const startDay = first.getDay();
      const total = last.getDate();
      const today = new Date();

      calLabel.textContent = `${cYear}年 ${cMonth + 1}月`;
      calBody.innerHTML = '';

      const prevLast = new Date(cYear, cMonth, 0).getDate();
      for (let i = startDay - 1; i >= 0; i--) mkDay(prevLast - i, true);

      for (let d = 1; d <= total; d++) {
        const ds = `${cYear}-${String(cMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
        const de = events.filter(e => e.date === ds);
        const isToday = today.getFullYear()===cYear && today.getMonth()===cMonth && today.getDate()===d;
        const dow = new Date(cYear, cMonth, d).getDay();
        mkDay(d, false, dow, de, isToday);
      }

      const rem = calBody.children.length % 7;
      if (rem) for (let i = 1; i <= 7 - rem; i++) mkDay(i, true);
    }

    function mkDay(d, other, dow=0, evts=[], today=false) {
      const el = document.createElement('div');
      el.className = 'calendar-day';
      if (other) el.classList.add('other-month');
      if (today) el.classList.add('today');
      if (dow === 0) el.classList.add('sunday');
      if (dow === 6) el.classList.add('saturday');
      let h = `<div class="day-number">${d}</div>`;
      evts.forEach(ev => { h += `<span class="calendar-event-dot" title="${ev.title} @ ${ev.venue}">${ev.title}</span>`; });
      el.innerHTML = h;
      calBody.appendChild(el);
    }

    prevBtn?.addEventListener('click', () => { cMonth--; if(cMonth<0){cMonth=11;cYear--;} render(); });
    nextBtn?.addEventListener('click', () => { cMonth++; if(cMonth>11){cMonth=0;cYear++;} render(); });
    render();
  }

  /* ---- Contact Form ---- */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = form.querySelector('#name')?.value.trim();
      const email = form.querySelector('#email')?.value.trim();
      const msg = form.querySelector('#message')?.value.trim();

      if (!name || !email || !msg) return toast('必須項目を入力してください', 'warn');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast('正しいメールアドレスを入力してください', 'warn');

      toast('お問い合わせを送信しました！', 'ok');
      form.reset();
    });
  }

  function toast(msg, type='info') {
    document.querySelector('.toast-msg')?.remove();
    const t = document.createElement('div');
    t.className = 'toast-msg';
    const bg = type==='ok' ? '#2e7d32' : type==='warn' ? '#e65100' : '#333';
    Object.assign(t.style, {
      position:'fixed', bottom:'100px', left:'50%',
      transform:'translateX(-50%) translateY(20px)',
      background: bg, color:'#fff',
      padding:'14px 28px', borderRadius:'999px',
      fontSize:'0.85rem', fontWeight:'600',
      boxShadow:'0 8px 30px rgba(0,0,0,0.2)',
      zIndex:'9999', opacity:'0',
      transition:'all 0.3s cubic-bezier(0.22,1,0.36,1)',
      maxWidth:'90vw', textAlign:'center',
    });
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(() => { t.style.opacity='1'; t.style.transform='translateX(-50%) translateY(0)'; });
    setTimeout(() => { t.style.opacity='0'; t.style.transform='translateX(-50%) translateY(20px)'; setTimeout(()=>t.remove(),300); }, 3200);
  }

  /* ---- Back to top ---- */
  const btt = document.createElement('button');
  btt.innerHTML = '<i class="fas fa-arrow-up"></i>';
  btt.setAttribute('aria-label', 'ページトップへ');
  Object.assign(btt.style, {
    position:'fixed', bottom:'88px', right:'24px',
    width:'44px', height:'44px', borderRadius:'50%',
    border:'1px solid rgba(0,0,0,0.1)',
    background:'var(--c-surface)', color:'var(--c-text)',
    fontSize:'0.9rem', cursor:'pointer',
    boxShadow:'0 4px 16px rgba(0,0,0,0.08)',
    zIndex:'89', opacity:'0', visibility:'hidden',
    transition:'all 0.35s cubic-bezier(0.22,1,0.36,1)',
    display:'flex', alignItems:'center', justifyContent:'center',
  });
  document.body.appendChild(btt);
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => {
    const show = window.scrollY > 500;
    btt.style.opacity = show ? '1' : '0';
    btt.style.visibility = show ? 'visible' : 'hidden';
  }, { passive: true });

  /* ---- Parallax hero image on scroll ---- */
  const heroBg = document.querySelector('.hero-bg img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.5) {
        heroBg.style.transform = `scale(1.05) translateY(${y * 0.15}px)`;
      }
    }, { passive: true });
  }

});
