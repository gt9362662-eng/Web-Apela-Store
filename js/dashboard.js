/* ═══════════════════════════════════════════════
   Apela Store — Dashboard JS
   Archivo: dashboard.js
═══════════════════════════════════════════════ */

/* ══ NÚMERO DE WHATSAPP ══════════════════════ */
const WHATSAPP_NUMBER = '50254304325';

/* ══ NÚMERO DE SOPORTE ═══════════════════════ */
const SUPPORT_NUMBER = '3108559070'; // ← Reemplaza con tu número

/* ══ MÉTODOS DE PAGO POR PAÍS ════════════════ */
const PAYMENT_METHODS = {
  'Estados Unidos': [
    {
      nombre: '💸 Zelle',
      emoji: '🇺🇸',
      detalle: [
        '👤 Nombre: Michael Suazo',
        '📞 Número Zelle: (804) 630-7411'
      ]
    }
  ],
  'Bolivia': [
    {
      nombre: '📱 TIGO MONEY',
      emoji: '🇧🇴',
      detalle: [
        '👤 Nombre: Pablo Bustamante',
        '📞 Número: 62656932'
      ]
    }
  ],
  'México': [
    {
      nombre: '🏦 ALBO',
      emoji: '🇲🇽',
      detalle: [
        '👤 Nombre: Radi López',
        '💳 Cuenta: 721180100042683432'
      ]
    },
    {
      nombre: '🏪 OXXO / NU',
      emoji: '🇲🇽',
      detalle: [
        '👤 Nombre: Radi López',
        '💳 Tarjeta OXXO (NU): 5101250686919389'
      ]
    }
  ],
  'Colombia': [
    {
      nombre: '💜 NEQUI',
      emoji: '🇨🇴',
      detalle: [
        '👤 Nombre: Xio Gue',
        '📞 Número Nequi: 3016043120'
      ]
    },
    {
      nombre: '🏦 BANCOLOMBIA',
      emoji: '🇨🇴',
      detalle: [
        '👤 Nombre: Ezequiel Morey',
        '🏦 Cuenta Ahorros: 76900007797'
      ]
    }
  ],
  'Argentina': [
    {
      nombre: '🏦 Ualá (CVU)',
      emoji: '🇦🇷',
      detalle: [
        '👤 Nombre: César Correa',
        '🔢 CVU: 0000177506175000981872',
        '🔑 Alias: cescorrea1',
        '🏦 Banco: Ualá'
      ]
    }
  ],
  'Perú': [
    {
      nombre: '📱 YAPE / PLIN',
      emoji: '🇵🇪',
      detalle: [
        '👤 Nombre: Frank Sanchez',
        '📞 Número: 954302258'
      ]
    }
  ],
  'Ecuador': [
    {
      nombre: '🏦 Banco Pichincha',
      emoji: '🇪🇨',
      detalle: [
        '👤 Nombre: Pedro Castañeda',
        '💳 Cuenta Ahorros: 2207195565',
        '🏦 Banco: Pichincha'
      ]
    }
  ],
  'Nicaragua': [
    {
      nombre: '🏦 BAC Nicaragua',
      emoji: '🇳🇮',
      detalle: [
        '👤 Nombre: Marnuth Gabriel Sanchez Gutierrez',
        '💳 N° Cuenta: 371674409',
        '🏦 IBAN: NI37BAMC00000000000371674409'
      ]
    }
  ],
  'Chile': [
    {
      nombre: '🏦 Banco Estado (CuentaRUT)',
      emoji: '🇨🇱',
      detalle: [
        '👤 Titular: Xavier Fuenzalida',
        '🔢 RUT: 23.710.151-0',
        '💳 CuentaRUT: 23710151'
      ]
    }
  ],
  'Paraguay': [
    {
      nombre: '🏦 Banco Itaú',
      emoji: '🇵🇾',
      detalle: [
        '👤 Titular: Diego Armando Leiva Roa',
        '💳 N° Cuenta: 300406285'
      ]
    }
  ],
  'Costa Rica': [
    {
      nombre: '📱 SINPE Móvil',
      emoji: '🇨🇷',
      detalle: [
        '👤 Nombre: Elizabet Acuña',
        '📞 SINPE Móvil: 72805302'
      ]
    }
  ],
  'España': [
    {
      nombre: '💙 Bizum',
      emoji: '🇪🇸',
      detalle: [
        '👤 Nombre: Xiomari Moreno',
        '📞 Número Bizum: 637 07 09 26'
      ]
    }
  ],
  'Panamá': [
    {
      nombre: '💳 Punto Pago Wally',
      emoji: '🇵🇦',
      detalle: [
        '👤 Nombre: José Chauran',
        '📞 N° Cuenta: +584128975265'
      ]
    }
  ],
  'República Dominicana': [
    {
      nombre: '🏦 Banreservas',
      emoji: '🇩🇴',
      detalle: [
        '👤 Nombre: Ezequiel Gómez',
        '💳 N° Cuenta: 9601546622'
      ]
    }
  ],
  'Venezuela': [
    {
      nombre: '📲 Pago Móvil',
      emoji: '🇻🇪',
      detalle: [
        '👤 Nombre: Jose',
        '📞 Teléfono: 04128975265',
        '🔢 Cédula: 31303430'
      ]
    }
  ],
  'Guatemala': [
    {
      nombre: '🏦 Banco BanRural',
      emoji: '🇬🇹',
      detalle: [
        '👤 Nombre: Juana López',
        '🏪 Número De Cuenta: 4027244498'
      ]
    }
    ]
  };


/* ── RELOJ ─────────────────────────────────── */
function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent =
    [now.getHours(), now.getMinutes(), now.getSeconds()]
      .map(n => String(n).padStart(2, '0'))
      .join(':');
}
updateClock();
setInterval(updateClock, 1000);

/* ── CERRAR SESIÓN ─────────────────────────── */
const logoutBtn     = document.getElementById('logout-btn');
const logoutOverlay = document.getElementById('logout-overlay');
const logoutConfirm = document.getElementById('logout-confirm');
const logoutCancel  = document.getElementById('logout-cancel');

logoutBtn.addEventListener('click', () => logoutOverlay.classList.add('active'));
logoutCancel.addEventListener('click', () => logoutOverlay.classList.remove('active'));
logoutConfirm.addEventListener('click', () => { window.location.href = 'index.html'; });
logoutOverlay.addEventListener('click', e => {
  if (e.target === logoutOverlay) logoutOverlay.classList.remove('active');
});

/* ── SOPORTE ────────────────────────────────── */
document.getElementById('support-btn').addEventListener('click', () => {
  const msg = '👋 Hola, necesito soporte con Apela Store.';
  const url = `https://wa.me/${SUPPORT_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
});

/* ── SIDEBAR ACTIVE ────────────────────────── */
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    item.classList.add('active');
  });
});

/* ── CANVAS DE PARTÍCULAS ──────────────────── */
(function () {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  function initParticles() {
    particles = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random()*W, y: Math.random()*H,
        vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3,
        r:Math.random()*1.5+.5, a:Math.random()
      });
    }
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(0,240,255,${p.a*.35})`; ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
    });
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize', () => { resize(); initParticles(); });
  resize(); initParticles(); draw();
})();

/* ══════════════════════════════════════════════
   MODAL — NUEVO SISTEMA DE PAGOS
══════════════════════════════════════════════ */

let selectedCountry  = null;
let selectedTime     = null;
let selectedPayment  = null;
let currentProduct   = null;
let currentOptions   = null;

const modalOverlay  = document.getElementById('modal-overlay');
const modalBox      = document.getElementById('modal-box');
const modalClose    = document.getElementById('modal-close');
const modalName     = document.getElementById('modal-product-name');
const modalSku      = document.getElementById('modal-product-sku');
const modalTimeOpts = document.getElementById('modal-time-options');
const stepTime      = document.getElementById('step-time');
const stepPayment   = document.getElementById('step-payment');
const paymentInfo   = document.getElementById('modal-payment-info');

const sumProduct = document.getElementById('sum-product');
const sumCountry = document.getElementById('sum-country');
const sumTime    = document.getElementById('sum-time');
const sumPrice   = document.getElementById('sum-price');
const sumPay     = document.getElementById('sum-pay');

/* ── Buscador de país ──────────────────────── */
const countrySearchInput = document.getElementById('country-search');

countrySearchInput.addEventListener('input', () => {
  const q = countrySearchInput.value.toLowerCase().trim();
  document.querySelectorAll('.country-option').forEach(opt => {
    const name = opt.dataset.country.toLowerCase();
    opt.style.display = name.includes(q) ? '' : 'none';
  });
});

/* ── Abre el modal ─────────────────────────── */
function openModal(name, sku, timeOptions) {
  selectedCountry  = null;
  selectedTime     = null;
  selectedPayment  = null;
  currentProduct   = { name, sku };
  currentOptions   = timeOptions;

  modalName.textContent = name;
  modalSku.textContent  = sku;

  stepTime.style.display    = 'none';
  stepPayment.style.display = 'none';

  // Reset búsqueda y países
  countrySearchInput.value = '';
  document.querySelectorAll('.country-option').forEach(c => {
    c.classList.remove('selected');
    c.style.display = '';
  });

  sumProduct.textContent = name;
  sumCountry.textContent = '—';
  sumTime.textContent    = '—';
  sumPrice.textContent   = '—';
  sumPay.textContent     = '—';

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/* ── Cierra el modal ───────────────────────── */
function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

/* ── Selección de PAÍS ─────────────────────── */
document.querySelectorAll('.country-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.country-option').forEach(c => c.classList.remove('selected'));
    opt.classList.add('selected');
    selectedCountry = opt.dataset.country;
    selectedTime    = null;
    selectedPayment = null;

    opt.style.transform = 'scale(.96)';
    setTimeout(() => { opt.style.transition = 'all .2s'; opt.style.transform = ''; }, 150);

    buildTimeOptions();
    stepTime.style.display    = 'block';
    stepPayment.style.display = 'none';

    sumCountry.textContent = selectedCountry;
    sumTime.textContent    = '—';
    sumPrice.textContent   = '—';
    sumPay.textContent     = '—';

    setTimeout(() => stepTime.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
  });
});

/* ── Construye opciones de TIEMPO ──────────── */
function buildTimeOptions() {
  modalTimeOpts.innerHTML = '';
  currentOptions.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'time-option';
    div.innerHTML = `
      <div class="time-option__label">${opt.label}</div>
      <div class="time-option__price">${opt.price}</div>
    `;
    div.style.opacity   = '0';
    div.style.transform = 'translateY(10px)';
    div.addEventListener('click', () => {
      document.querySelectorAll('.time-option').forEach(t => t.classList.remove('selected'));
      div.classList.add('selected');
      selectedTime    = opt;
      selectedPayment = null;
      buildPaymentInfo();
      stepPayment.style.display = 'block';
      updateSummary();
      setTimeout(() => stepPayment.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
    });
    modalTimeOpts.appendChild(div);
    setTimeout(() => {
      div.style.transition = 'opacity .3s, transform .3s';
      div.style.opacity    = '1';
      div.style.transform  = 'translateY(0)';
    }, i * 80 + 50);
  });
}

/* ── Construye la info de MÉTODO DE PAGO ───── */
function buildPaymentInfo() {
  const methods = PAYMENT_METHODS[selectedCountry] || [];
  paymentInfo.innerHTML = '';

  if (methods.length === 0) {
    paymentInfo.innerHTML = '<div class="pay-info-empty">No hay métodos disponibles para este país.</div>';
    selectedPayment = null;
    updateSummary();
    return;
  }

  if (methods.length === 1) {
    selectedPayment = methods[0];
    updateSummary();
  }

  methods.forEach((method, i) => {
    const card = document.createElement('div');
    card.className = 'pay-info-card' + (methods.length === 1 ? ' auto-selected' : '');
    if (methods.length > 1) card.classList.add('selectable');

    const lines = method.detalle.map(l => `<div class="pay-info-line">${l}</div>`).join('');
    card.innerHTML = `
      <div class="pay-info-header">
        <span class="pay-info-name">${method.nombre}</span>
        ${methods.length > 1 ? '<span class="pay-info-check">○</span>' : '<span class="pay-info-check active">✓</span>'}
      </div>
      <div class="pay-info-details">${lines}</div>
    `;

    if (methods.length > 1) {
      card.addEventListener('click', () => {
        document.querySelectorAll('.pay-info-card').forEach(c => {
          c.classList.remove('selected-method');
          const chk = c.querySelector('.pay-info-check');
          if (chk) chk.textContent = '○';
        });
        card.classList.add('selected-method');
        const chk = card.querySelector('.pay-info-check');
        if (chk) { chk.textContent = '✓'; chk.classList.add('active'); }
        selectedPayment = method;
        updateSummary();

        card.style.transform = 'scale(.98)';
        setTimeout(() => { card.style.transition = 'all .2s'; card.style.transform = ''; }, 150);
      });

      if (i === 0) {
        card.classList.add('selected-method');
        const chk = card.querySelector('.pay-info-check');
        if (chk) { chk.textContent = '✓'; chk.classList.add('active'); }
        selectedPayment = method;
        updateSummary();
      }
    }

    card.style.opacity   = '0';
    card.style.transform = 'translateY(10px)';
    paymentInfo.appendChild(card);
    setTimeout(() => {
      card.style.transition = 'opacity .3s, transform .3s';
      card.style.opacity    = '1';
      card.style.transform  = 'translateY(0)';
    }, i * 80 + 50);
  });
}

/* ── Actualiza el resumen ──────────────────── */
function updateSummary() {
  if (selectedCountry) sumCountry.textContent = selectedCountry;
  if (selectedTime)    { sumTime.textContent = selectedTime.label; sumPrice.textContent = selectedTime.price; }
  if (selectedPayment) sumPay.textContent = selectedPayment.nombre;
}

/* ── Botón CANCELAR PAGO ───────────────────── */
document.getElementById('btn-cancel-pay').addEventListener('click', () => {
  closeModal();
});

/* ── Botón SUBIR COMPROBANTE → WhatsApp ─────── */
document.getElementById('btn-upload-voucher').addEventListener('click', () => {
  if (!selectedCountry || !selectedTime || !selectedPayment) {
    alert('Por favor completa todos los pasos antes de continuar.');
    return;
  }

  modalBox.style.transform = 'scale(.9)';
  modalBox.style.opacity   = '0';
  setTimeout(() => {
    closeModal();
    modalBox.style.transform = '';
    modalBox.style.opacity   = '';
  }, 300);

  launchConfetti();

  const successOverlay = document.getElementById('success-overlay');
  setTimeout(() => successOverlay.classList.add('active'), 200);

  const msg = buildWhatsAppMsg();
  setTimeout(() => {
    successOverlay.classList.remove('active');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  }, 2200);
});

/* ── Construye el mensaje de WhatsApp ──────── */
function buildWhatsAppMsg() {
  const detalles = selectedPayment.detalle.join('\n');
  return (
    `🎮 *APELA STORE — NUEVO PEDIDO*\n\n` +
    `📦 *Producto:* ${currentProduct.name} (${currentProduct.sku})\n` +
    `🌎 *País:* ${selectedCountry}\n` +
    `⏱ *Tiempo:* ${selectedTime.label}\n` +
    `💰 *Precio:* ${selectedTime.price}\n` +
    `💳 *Método de pago usado:* ${selectedPayment.nombre}\n\n` +
    `📋 *Datos del método de pago:*\n${detalles}\n\n` +
    `📸 *Adjunto mi comprobante de pago.*\n\n` +
    `_Pedido generado desde Apela Store_`
  );
}

/* ══ CONFETTI ═════════════════════════════════ */
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  canvas.style.display = 'block';
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');

  const COLORS = ['#00f0ff','#7b2fff','#ff2f7b','#00ff88','#ffffff','#ffdd00'];
  const pieces = [];

  for (let i = 0; i < 120; i++) {
    pieces.push({
      x:    Math.random() * canvas.width,
      y:    -10 - Math.random() * 200,
      w:    6 + Math.random() * 8,
      h:    6 + Math.random() * 8,
      rot:  Math.random() * 360,
      rotV: (Math.random() - .5) * 8,
      vx:   (Math.random() - .5) * 4,
      vy:   3 + Math.random() * 5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: 1,
      shape: Math.random() > .5 ? 'rect' : 'circle'
    });
  }

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    pieces.forEach(p => {
      if (p.y > canvas.height + 20) return;
      alive = true;
      p.x   += p.vx; p.y += p.vy; p.rot += p.rotV; p.vy += 0.1;
      if (p.y > canvas.height * .7) p.alpha = Math.max(0, p.alpha - .02);
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect') { ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h); }
      else { ctx.beginPath(); ctx.arc(0, 0, p.w/2, 0, Math.PI*2); ctx.fill(); }
      ctx.restore();
    });
    frame++;
    if (frame < 180 || alive) { requestAnimationFrame(draw); }
    else { ctx.clearRect(0, 0, canvas.width, canvas.height); canvas.style.display = 'none'; }
  }
  draw();
}