/*
 * APELA STORE — APP.JS
 * Sistema de usuarios con JSONBin.io (base de datos gratuita REST)
 * Internacionalización ES / EN
 * Partículas de fondo, reloj, validación, fortaleza de contraseña
 *
 * CONFIGURACIÓN JSONBin:
 * 1. Ve a https://jsonbin.io y crea una cuenta gratuita.
 * 2. Crea un nuevo Bin con este contenido inicial: {"users": []}
 * 3. Copia tu BIN_ID y tu X-Master-Key (API Key) y pégalos abajo.
 */

'use strict';

/* ══════════════════════════════════════════
   CONFIGURACIÓN — JSONBin.io
   Pasos para activarlo:
   1. Crear cuenta gratis en https://jsonbin.io
   2. Ir a "Bins" > "New Bin" y poner: {"users":[]}
   3. Copiar el ID del bin (aparece en la URL) → BIN_ID
   4. Ir a "API Keys" y copiar la Master Key → API_KEY
   ══════════════════════════════════════════ */
const JSONBIN = {
  BIN_ID:  '69dd8ea4aaba882197f7285c',       // Reemplaza con tu Bin ID
  API_KEY: '$2a$10$/jjdWg3OVIxM90cck83r8OACyPpGRzEw8sGG5tEUqbEFYRz38FyiK',      // Reemplaza con tu Master Key
  BASE:    'https://api.jsonbin.io/v3/b'
};

const JSONBIN_CONFIGURED = !JSONBIN.BIN_ID.startsWith('TU');

/* ══════════════════════════════════════════
   TRADUCCIONES
   ══════════════════════════════════════════ */
const LANG = {
  es: {
    status:       'Conexión encriptada',
    heroSub:      'Inicializar protocolo de autenticación',
    tabLogin:     'Iniciar Sesión',
    tabReg:       'Registrarse',
    loginDesc:    'Ingresa tus credenciales para acceder al sistema.',
    labelUser:    'Usuario o Correo',
    labelPass:    'Contraseña',
    rememberMe:   'Recordar sesión',
    forgotPass:   '¿Olvidaste tu clave?',
    btnLogin:     'Iniciar Sesión',
    savedUsers:   'Usuarios guardados',
    regDesc:      'Crea una nueva identidad en la red de Apela Store.',
    labelFname:   'Nombre',
    labelLname:   'Apellido',
    labelUsername:'Nombre de usuario',
    labelEmail:   'Correo Electrónico',
    labelNewPass: 'Contraseña',
    labelConfirm: 'Confirmar Contraseña',
    strengthNone: 'Fortaleza: —',
    strengthL: ['Fortaleza: —','Fortaleza: Crítica','Fortaleza: Débil','Fortaleza: Moderada','Fortaleza: Fuerte','Fortaleza: Máxima'],
    termsText:    'Acepto los ',
    termsLink:    'Términos de Servicio',
    termsAnd:     ' y la ',
    privacyLink:  'Política de Privacidad',
    btnRegister:  'Crear Cuenta',
    btnContinue:  'Continuar',
    footerEncrypt:'Cifrado 256-Bit',
    footerMonitor:'Todas las conexiones son monitoreadas',
    adminBtn:     'Usuarios',
    usersTitle:   'Usuarios Registrados',
    usersLoading: 'Cargando usuarios...',
    usersEmpty:   'No hay usuarios registrados aún.',
    colUser:      'Usuario',
    colName:      'Nombre Completo',
    colEmail:     'Correo',
    colDate:      'Registro',
    glitchText:   'Acceso Seguro',
    // Errores login
    errUserReq:   '> El usuario es obligatorio',
    errPassReq:   '> La contraseña es obligatoria',
    errPassShort: '> Mínimo 6 caracteres',
    errUserNotFound: '> Usuario o contraseña incorrectos',
    // Éxito login
    loginOkTitle: 'Acceso Concedido',
    loginOkMsg:   (u) => `Bienvenido de nuevo, ${u}. Identidad verificada.`,
    // Errores registro
    errFnameReq:    '> El nombre es obligatorio',
    errLnameReq:    '> El apellido es obligatorio',
    errUnameReq:    '> El nombre de usuario es obligatorio',
    errUnameShort:  '> Mínimo 3 caracteres',
    errUnameInvalid:'> Solo letras, números y guión bajo',
    errUnameUsed:   '> Ese usuario ya existe',
    errEmailReq:    '> El correo es obligatorio',
    errEmailInvalid:'> Formato de correo inválido',
    errEmailUsed:   '> Ese correo ya está registrado',
    errPassReqReg:  '> La contraseña es obligatoria',
    errPassShortReg:'> Mínimo 8 caracteres',
    errConfirmReq:  '> Confirma tu contraseña',
    errConfirmMatch:'> Las contraseñas no coinciden',
    errTerms:       '> Debes aceptar los términos',
    regOkTitle:     'Cuenta Creada',
    regOkMsg:       (u) => `Bienvenido a Apela Store, ${u}. Tu cuenta está activa.`,
    // DB
    dbOk:   'Base de datos conectada',
    dbFail: 'Modo local activado',
    dbConfigNote: 'Configura JSONBin en app.js para guardar en la nube',
  },
  en: {
    status:       'Encrypted connection',
    heroSub:      'Initialize authentication protocol',
    tabLogin:     'Login',
    tabReg:       'Register',
    loginDesc:    'Enter your credentials to access the system.',
    labelUser:    'Username or Email',
    labelPass:    'Password',
    rememberMe:   'Remember session',
    forgotPass:   'Forgot your key?',
    btnLogin:     'Login',
    savedUsers:   'Saved users',
    regDesc:      'Create a new identity in the Apela Store network.',
    labelFname:   'First Name',
    labelLname:   'Last Name',
    labelUsername:'Username',
    labelEmail:   'Email Address',
    labelNewPass: 'Password',
    labelConfirm: 'Confirm Password',
    strengthNone: 'Strength: —',
    strengthL: ['Strength: —','Strength: Critical','Strength: Weak','Strength: Moderate','Strength: Strong','Strength: Maximum'],
    termsText:    'I accept the ',
    termsLink:    'Terms of Service',
    termsAnd:     ' and the ',
    privacyLink:  'Privacy Policy',
    btnRegister:  'Create Account',
    btnContinue:  'Continue',
    footerEncrypt:'256-Bit Encrypted',
    footerMonitor:'All connections are monitored',
    adminBtn:     'Users',
    usersTitle:   'Registered Users',
    usersLoading: 'Loading users...',
    usersEmpty:   'No registered users yet.',
    colUser:      'Username',
    colName:      'Full Name',
    colEmail:     'Email',
    colDate:      'Registered',
    glitchText:   'Secure Access',
    errUserReq:   '> Username is required',
    errPassReq:   '> Password is required',
    errPassShort: '> Minimum 6 characters',
    errUserNotFound: '> Incorrect username or password',
    loginOkTitle: 'Access Granted',
    loginOkMsg:   (u) => `Welcome back, ${u}. Identity verified.`,
    errFnameReq:    '> First name is required',
    errLnameReq:    '> Last name is required',
    errUnameReq:    '> Username is required',
    errUnameShort:  '> Minimum 3 characters',
    errUnameInvalid:'> Only letters, numbers and underscore',
    errUnameUsed:   '> Username already taken',
    errEmailReq:    '> Email is required',
    errEmailInvalid:'> Invalid email format',
    errEmailUsed:   '> Email already registered',
    errPassReqReg:  '> Password is required',
    errPassShortReg:'> Minimum 8 characters',
    errConfirmReq:  '> Please confirm your password',
    errConfirmMatch:'> Passwords do not match',
    errTerms:       '> You must accept the terms',
    regOkTitle:     'Account Created',
    regOkMsg:       (u) => `Welcome to Apela Store, ${u}. Your account is active.`,
    dbOk:   'Database connected',
    dbFail: 'Local mode active',
    dbConfigNote: 'Set up JSONBin in app.js to save to the cloud',
  }
};

/* ══════════════════════════════════════════
   ESTADO GLOBAL
   ══════════════════════════════════════════ */
let currentLang = localStorage.getItem('apela_lang') || 'es';
let localUsers  = JSON.parse(localStorage.getItem('apela_users') || '[]');

/* ══════════════════════════════════════════
   i18n — APLICAR IDIOMA
   ══════════════════════════════════════════ */
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('apela_lang', lang);
  const t = LANG[lang];

  // Todos los elementos con data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (typeof t[key] === 'string') el.textContent = t[key];
  });

  // Placeholders
  document.querySelectorAll('[data-ph-es]').forEach(el => {
    el.placeholder = lang === 'es' ? el.dataset.phEs : el.dataset.phEn;
  });

  // Glitch title
  const glitch = document.getElementById('hero-glitch');
  if (glitch) {
    glitch.textContent = t.glitchText;
    glitch.dataset.text = t.glitchText;
  }

  // Botón de idioma
  document.getElementById('lang-code').textContent = lang === 'es' ? 'ES' : 'EN';

  // Título de página
  document.title = lang === 'es' ? 'Apela Store — Acceso Seguro' : 'Apela Store — Secure Access';
  document.documentElement.lang = lang;

  // Panel de usuarios si está abierto
  renderUsersTable();
}

document.getElementById('lang-btn').addEventListener('click', () => {
  applyLang(currentLang === 'es' ? 'en' : 'es');
});

/* ══════════════════════════════════════════
   JSONBIN — API
   ══════════════════════════════════════════ */
async function dbRead() {
  if (!JSONBIN_CONFIGURED) return { users: localUsers };
  try {
    const res = await fetch(`${JSONBIN.BASE}/${JSONBIN.BIN_ID}/latest`, {
      headers: { 'X-Master-Key': JSONBIN.API_KEY }
    });
    if (!res.ok) throw new Error('Read failed');
    const json = await res.json();
    return json.record || { users: [] };
  } catch {
    return { users: localUsers };
  }
}

async function dbWrite(data) {
  if (!JSONBIN_CONFIGURED) {
    localUsers = data.users;
    localStorage.setItem('apela_users', JSON.stringify(localUsers));
    return true;
  }
  try {
    const res = await fetch(`${JSONBIN.BASE}/${JSONBIN.BIN_ID}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'X-Master-Key': JSONBIN.API_KEY },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Write failed');
    // Sync local backup
    localUsers = data.users;
    localStorage.setItem('apela_users', JSON.stringify(localUsers));
    return true;
  } catch {
    localUsers = data.users;
    localStorage.setItem('apela_users', JSON.stringify(localUsers));
    return false;
  }
}

/* ══════════════════════════════════════════
   RELOJ
   ══════════════════════════════════════════ */
(function initClock() {
  const el = document.getElementById('clock');
  if (!el) return;
  const tick = () => { el.textContent = new Date().toTimeString().slice(0, 8); };
  tick();
  setInterval(tick, 1000);
})();

/* ══════════════════════════════════════════
   CANVAS — PARTÍCULAS
   ══════════════════════════════════════════ */
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles;
  const COUNT = 75, MAX_DIST = 135, MOUSE_DIST = 150;
  let mouse = { x: -9999, y: -9999 };

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }

  class P {
    constructor() { this.reset(true); }
    reset(rand) {
      this.x  = rand ? Math.random() * W : (Math.random() > .5 ? 0 : W);
      this.y  = rand ? Math.random() * H : Math.random() * H;
      this.vx = (Math.random() - .5) * .38;
      this.vy = (Math.random() - .5) * .38;
      this.r  = Math.random() * 1.4 + .5;
      this.a  = Math.random() * .5 + .15;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < -10 || this.x > W+10 || this.y < -10 || this.y > H+10) this.reset(false);
      const dx = this.x - mouse.x, dy = this.y - mouse.y;
      const d  = Math.hypot(dx, dy);
      if (d < MOUSE_DIST && d > 0) { const f = (MOUSE_DIST - d) / MOUSE_DIST * .016; this.vx += dx/d*f; this.vy += dy/d*f; }
      const spd = Math.hypot(this.vx, this.vy);
      if (spd > 1.1) { this.vx *= .9; this.vy *= .9; }
    }
    draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI*2); ctx.fillStyle = `rgba(59,168,255,${this.a})`; ctx.fill(); }
  }

  function init() { resize(); particles = Array.from({length: COUNT}, () => new P()); }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update(); particles[i].draw();
      for (let j = i+1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const d = Math.hypot(a.x-b.x, a.y-b.y);
        if (d < MAX_DIST) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(26,127,232,${(1 - d/MAX_DIST) * 0.18})`; ctx.lineWidth = .6; ctx.stroke();
        }
      }
    }
    requestAnimationFrame(loop);
  }

  init(); loop();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('touchmove', e => { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; }, {passive:true});
})();

/* ══════════════════════════════════════════
   TABS
   ══════════════════════════════════════════ */
(function initTabs() {
  const tL = document.getElementById('tab-login');
  const tR = document.getElementById('tab-register');
  const pL = document.getElementById('panel-login');
  const pR = document.getElementById('panel-register');

  function activate(activeTab, activePanel, otherTab, otherPanel) {
    activeTab.classList.add('tab--active'); activeTab.setAttribute('aria-selected','true');
    otherTab.classList.remove('tab--active'); otherTab.setAttribute('aria-selected','false');
    activePanel.classList.add('panel--active'); otherPanel.classList.remove('panel--active');
    clearAllErrors();
  }

  tL.addEventListener('click', () => activate(tL, pL, tR, pR));
  tR.addEventListener('click', () => activate(tR, pR, tL, pL));
})();

/* ══════════════════════════════════════════
   TOGGLE CONTRASEÑA
   ══════════════════════════════════════════ */
document.querySelectorAll('.field__toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    if (!input) return;
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.style.color = show ? 'var(--blue-glow)' : '';
  });
});

/* ══════════════════════════════════════════
   FORTALEZA DE CONTRASEÑA
   ══════════════════════════════════════════ */
(function initStrength() {
  const input = document.getElementById('reg-pass');
  const fill  = document.getElementById('strength-fill');
  const label = document.getElementById('strength-label');
  if (!input) return;

  const colors = ['var(--text-3)','var(--red)','#ff9944','#ffe066','var(--green-dim)','var(--green)'];
  const pcts   = [0, 18, 38, 60, 80, 100];

  function score(v) {
    if (!v) return 0;
    let s = 0;
    if (v.length >= 8)  s++;
    if (v.length >= 12) s++;
    if (/[A-Z]/.test(v)) s++;
    if (/[0-9]/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v)) s++;
    return Math.min(s, 5);
  }

  input.addEventListener('input', () => {
    const s = score(input.value);
    fill.style.width      = pcts[s] + '%';
    fill.style.background = colors[s];
    label.textContent     = LANG[currentLang].strengthL[s];
    label.style.color     = colors[s];
  });
})();

/* ══════════════════════════════════════════
   HELPERS VALIDACIÓN
   ══════════════════════════════════════════ */
function showError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg; el.classList.add('visible');
}
function clearError(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = ''; el.classList.remove('visible');
}
function clearAllErrors() {
  document.querySelectorAll('.field__error').forEach(e => { e.textContent=''; e.classList.remove('visible'); });
  document.querySelectorAll('.field__input').forEach(e => { e.classList.remove('invalid','valid'); });
}
function setInvalid(inputEl, errId, msg) {
  inputEl.classList.add('invalid'); inputEl.classList.remove('valid');
  showError(errId, msg);
  return false;
}
function setValid(inputEl) {
  inputEl.classList.add('valid'); inputEl.classList.remove('invalid');
}

/* ══════════════════════════════════════════
   USUARIOS GUARDADOS (login rápido)
   ══════════════════════════════════════════ */
function renderSavedUsers() {
  const wrap  = document.getElementById('saved-users-wrap');
  const grid  = document.getElementById('saved-users-grid');
  if (!wrap || !grid) return;
  const users = JSON.parse(localStorage.getItem('apela_users') || '[]');
  if (users.length === 0) { wrap.style.display='none'; return; }
  wrap.style.display = 'block';
  grid.innerHTML = users.map(u => `
    <div class="saved-user-chip" data-username="${u.username}" data-email="${u.email}">
      <div class="saved-user-chip__avatar">${(u.fname||u.username||'?')[0].toUpperCase()}</div>
      ${u.username}
    </div>`).join('');
  grid.querySelectorAll('.saved-user-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.getElementById('login-user').value = chip.dataset.username;
      document.getElementById('login-pass').focus();
    });
  });
}

/* ══════════════════════════════════════════
   FORM LOGIN
   ══════════════════════════════════════════ */
(function initLoginForm() {
  const form = document.getElementById('form-login');
  const btn  = document.getElementById('login-btn');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    clearAllErrors();
    const t    = LANG[currentLang];
    const user = document.getElementById('login-user');
    const pass = document.getElementById('login-pass');
    let valid  = true;

    if (!user.value.trim()) { valid = setInvalid(user, 'login-user-err', t.errUserReq); }
    else setValid(user);

    if (!pass.value) { setInvalid(pass, 'login-pass-err', t.errPassReq); valid = false; }
    else if (pass.value.length < 6) { setInvalid(pass, 'login-pass-err', t.errPassShort); valid = false; }
    else setValid(pass);

    if (!valid) return;

    btn.classList.add('loading'); btn.disabled = true;

    // Leer usuarios
    const db = await dbRead();
    const dbUsers = db.users || [];

    const query   = user.value.trim().toLowerCase();
    const found   = dbUsers.find(u =>
      u.username.toLowerCase() === query ||
      u.email.toLowerCase()    === query
    );

    await delay(1200);
    btn.classList.remove('loading'); btn.disabled = false;

    if (!found || found.password !== simpleHash(pass.value)) {
      setInvalid(user, 'login-user-err', t.errUserNotFound);
      setInvalid(pass, 'login-pass-err', ' ');
      return;
    }

    setValid(user); setValid(pass);

    // Recordar sesión
    if (document.getElementById('remember-me').checked) {
      localStorage.setItem('apela_session', JSON.stringify({ username: found.username, name: found.fname }));
    }

    showOverlay(t.loginOkTitle, t.loginOkMsg(found.fname || found.username), false);
  });

  document.getElementById('login-user').addEventListener('input', () => clearError('login-user-err'));
  document.getElementById('login-pass').addEventListener('input', () => clearError('login-pass-err'));
})();

/* ══════════════════════════════════════════
   FORM REGISTRO
   ══════════════════════════════════════════ */
(function initRegisterForm() {
  const form = document.getElementById('form-register');
  const btn  = document.getElementById('register-btn');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    clearAllErrors();
    const t = LANG[currentLang];

    const fname   = document.getElementById('reg-fname');
    const lname   = document.getElementById('reg-lname');
    const uname   = document.getElementById('reg-username');
    const email   = document.getElementById('reg-email');
    const pass    = document.getElementById('reg-pass');
    const confirm = document.getElementById('reg-confirm');
    const terms   = document.getElementById('terms-check');
    let valid = true;

    if (!fname.value.trim()) { setInvalid(fname,'reg-fname-err',t.errFnameReq); valid=false; } else setValid(fname);
    if (!lname.value.trim()) { setInvalid(lname,'reg-lname-err',t.errLnameReq); valid=false; } else setValid(lname);

    const un = uname.value.trim();
    if (!un)                        { setInvalid(uname,'reg-username-err',t.errUnameReq);    valid=false; }
    else if (un.length < 3)         { setInvalid(uname,'reg-username-err',t.errUnameShort);  valid=false; }
    else if (!/^[\w]+$/.test(un))   { setInvalid(uname,'reg-username-err',t.errUnameInvalid);valid=false; }
    else setValid(uname);

    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const em = email.value.trim();
    if (!em)               { setInvalid(email,'reg-email-err',t.errEmailReq);    valid=false; }
    else if (!emailRx.test(em)) { setInvalid(email,'reg-email-err',t.errEmailInvalid); valid=false; }
    else setValid(email);

    if (!pass.value)            { setInvalid(pass,'reg-pass-err',t.errPassReqReg);  valid=false; }
    else if (pass.value.length < 8){ setInvalid(pass,'reg-pass-err',t.errPassShortReg); valid=false; }
    else setValid(pass);

    if (!confirm.value)             { setInvalid(confirm,'reg-confirm-err',t.errConfirmReq);  valid=false; }
    else if (confirm.value !== pass.value) { setInvalid(confirm,'reg-confirm-err',t.errConfirmMatch); valid=false; }
    else setValid(confirm);

    if (!terms.checked) { showError('terms-err', t.errTerms); valid=false; }

    if (!valid) return;

    btn.classList.add('loading'); btn.disabled = true;

    // Verificar duplicados
    const db = await dbRead();
    const dbUsers = db.users || [];

    const unameTaken = dbUsers.some(u => u.username.toLowerCase() === un.toLowerCase());
    const emailTaken = dbUsers.some(u => u.email.toLowerCase()    === em.toLowerCase());

    if (unameTaken) { setInvalid(uname,'reg-username-err',t.errUnameUsed); btn.classList.remove('loading'); btn.disabled=false; return; }
    if (emailTaken) { setInvalid(email,'reg-email-err',t.errEmailUsed);    btn.classList.remove('loading'); btn.disabled=false; return; }

    // Guardar nuevo usuario
    const newUser = {
      id:       Date.now(),
      username: un,
      fname:    fname.value.trim(),
      lname:    lname.value.trim(),
      email:    em,
      password: simpleHash(pass.value),
      createdAt:new Date().toISOString()
    };

    dbUsers.push(newUser);
    await dbWrite({ users: dbUsers });

    await delay(1000);
    btn.classList.remove('loading'); btn.disabled=false;

    form.reset();
    renderSavedUsers();
    showOverlay(t.regOkTitle, t.regOkMsg(newUser.fname), false);
  });

  ['reg-fname','reg-lname','reg-username','reg-email','reg-pass','reg-confirm'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clearError(id + '-err'));
  });
  document.getElementById('terms-check')?.addEventListener('change', () => clearError('terms-err'));
})();

/* ══════════════════════════════════════════
   OVERLAY
   ══════════════════════════════════════════ */
function showOverlay(title, msg, isError = false) {
  const ov    = document.getElementById('success-overlay');
  const oT    = document.getElementById('overlay-title');
  const oM    = document.getElementById('overlay-msg');
  const oFill = document.getElementById('overlay-bar-fill');
  const oIcon = document.getElementById('overlay-icon-wrap');
  if (!ov) return;
  oT.textContent = title;
  oM.textContent = msg;
  oIcon.className = 'overlay__icon' + (isError ? ' error' : '');
  if (isError) {
    oIcon.innerHTML = `<svg viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="27" stroke="currentColor" stroke-width="2"/><path d="M20 20l20 20M40 20L20 40" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>`;
  } else {
    oIcon.innerHTML = `<svg viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="27" stroke="currentColor" stroke-width="2"/><path d="M18 30l8 8 16-16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  ov.classList.add('visible');
  ov.setAttribute('aria-hidden','false');
  oFill.style.width = '0%';
  requestAnimationFrame(() => requestAnimationFrame(() => { oFill.style.width = '100%'; }));
}

document.getElementById('overlay-close')?.addEventListener('click', () => {
  const ov = document.getElementById('success-overlay');
  ov.classList.remove('visible');
  ov.setAttribute('aria-hidden','true');
  clearAllErrors();
});

/* ══════════════════════════════════════════
   PANEL ADMIN — VER USUARIOS
   ══════════════════════════════════════════ */
function renderUsersTable() {
  const wrap  = document.getElementById('users-table-wrap');
  if (!wrap) return;
  const t     = LANG[currentLang];
  const users = JSON.parse(localStorage.getItem('apela_users') || '[]');
  if (users.length === 0) {
    wrap.innerHTML = `<p class="users-empty">${t.usersEmpty}</p>`;
    return;
  }
  const rows = users.map(u => `
    <tr>
      <td>${u.username}</td>
      <td>${u.fname} ${u.lname}</td>
      <td>${u.email}</td>
      <td>${new Date(u.createdAt).toLocaleDateString(currentLang === 'es' ? 'es-CO' : 'en-US')}</td>
    </tr>`).join('');

  wrap.innerHTML = `
    <table class="users-table">
      <thead>
        <tr>
          <th>${t.colUser}</th>
          <th>${t.colName}</th>
          <th>${t.colEmail}</th>
          <th>${t.colDate}</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;
}

document.getElementById('admin-btn')?.addEventListener('click', () => {
  const panel = document.getElementById('users-panel');
  if (panel.classList.contains('open')) {
    panel.classList.remove('open');
  } else {
    renderUsersTable();
    panel.classList.add('open');
  }
});

document.getElementById('users-panel-close')?.addEventListener('click', () => {
  document.getElementById('users-panel').classList.remove('open');
});

/* ══════════════════════════════════════════
   HASH SIMPLE (no criptográfico, solo demo)
   Para producción usar bcrypt o Argon2 en backend.
   ══════════════════════════════════════════ */
function simpleHash(str) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = (hash * 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0') + btoa(str.slice(0,3) + str.length).replace(/=/g,'');
}

/* ══════════════════════════════════════════
   UTIL
   ══════════════════════════════════════════ */
function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

/* ══════════════════════════════════════════
   INIT
   ══════════════════════════════════════════ */
applyLang(currentLang);
renderSavedUsers();