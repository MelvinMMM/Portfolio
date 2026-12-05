(function () {
  const switchBtn = document.getElementById('mode-switch');
  const musicToggleBtn = document.getElementById('music-toggle');
  const body = document.body;

  const portrait = document.querySelector('.portrait');
  const brandLogo = document.querySelector('.brand-logo');
  const favicon = document.querySelector('link[rel="icon"]');

  const THEME_KEY = 'mm_theme_mode';
  const TRANSITION_CLASS = 'theme-transition';

  const sonicMusic = new Audio('music/musique-46.mp3');
  sonicMusic.loop = true;

  const ringSound = new Audio('music/ring_sound.mp3');

  sonicMusic.volume = 0.15;
  ringSound.volume = 0.1;

  let isMuted = false;

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderMusicButton(muted) {
    if (muted) {
      musicToggleBtn.innerHTML = '<span aria-hidden="true">🔇</span>';
      musicToggleBtn.setAttribute('aria-label', 'Activer la musique');
      musicToggleBtn.setAttribute('title', 'Activer la musique');
      musicToggleBtn.setAttribute('aria-pressed', 'false');
    } else {
      musicToggleBtn.innerHTML = '<span aria-hidden="true">🔊</span>';
      musicToggleBtn.setAttribute('aria-label', 'Couper la musique');
      musicToggleBtn.setAttribute('title', 'Couper la musique');
      musicToggleBtn.setAttribute('aria-pressed', 'true');
    }
  }

  musicToggleBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    if (isMuted) {
      sonicMusic.volume = 0;
      sonicMusic.pause();
    } else {
      sonicMusic.volume = 0.15;
      sonicMusic.play().catch(() => { });
    }
    renderMusicButton(isMuted);
  });

  let ringInterval = null;
  const ringImages = ['img/sonic/ring1.png', 'img/sonic/ring2.png', 'img/sonic/ring3.gif', 'img/sonic/ring4.gif', 'img/sonic/ring5.gif'];

  function spawnRing() {
    if (prefersReducedMotion()) return;
    const ring = document.createElement('img');
    ring.src = ringImages[Math.floor(Math.random() * ringImages.length)];
    ring.alt = '';
    ring.setAttribute('aria-hidden', 'true');
    ring.classList.add('falling-ring');
    ring.style.left = Math.random() * 100 + 'vw';
    ring.style.transform = `rotate(${Math.random() * 360}deg)`;

    document.body.appendChild(ring);

    ring.addEventListener('animationend', () => ring.remove());
  }

  function startRings() {
    if (prefersReducedMotion()) return;
    if (!ringInterval) {
      ringInterval = setInterval(spawnRing, 250);
    }
  }

  function stopRings() {
    clearInterval(ringInterval);
    ringInterval = null;

    document.querySelectorAll('.falling-ring').forEach(r => r.remove());
  }

  function enableTransition() {
    body.classList.add(TRANSITION_CLASS);
    setTimeout(() => body.classList.remove(TRANSITION_CLASS), 600);
  }

  function setMode(mode, save = true, userInitiated = false) {
    enableTransition();

    if (mode === 'sonic') {
      body.classList.add('sonic-mode');

      if (portrait) {
        portrait.src = 'img/sonic/sonic.png';
        portrait.alt = '';
      }

      if (brandLogo) {
        brandLogo.src = 'img/sonic/logo-sonic.png';
        brandLogo.alt = '';
      }

      if (favicon) {
        favicon.href = 'img/sonic/logo-sonic.png';
      }

      switchBtn.innerHTML = '<span aria-hidden="true">💻</span> Mode Tech';
      switchBtn.setAttribute('aria-pressed', 'true');

      musicToggleBtn.classList.remove('hidden');

      if (userInitiated) {
        isMuted = false;
        sonicMusic.volume = 0.15;
        renderMusicButton(false);
        ringSound.play().catch(() => { });
        sonicMusic.play().catch(() => { });
      } else {
        isMuted = true;
        sonicMusic.pause();
        renderMusicButton(true);
      }

      startRings();

    } else {
      body.classList.remove('sonic-mode');

      if (portrait) {
        portrait.src = 'img/melvin_portrait.png';
        portrait.alt = '';
      }

      if (brandLogo) {
        brandLogo.src = 'img/logo.png';
        brandLogo.alt = '';
      }

      if (favicon) {
        favicon.href = 'favicon.png';
      }

      switchBtn.innerHTML = '<img src="img/sonic/sonic-icon.svg" alt="" aria-hidden="true" class="btn-sonic-icon"> Mode Sonic';
      switchBtn.setAttribute('aria-pressed', 'false');

      musicToggleBtn.classList.add('hidden');

      sonicMusic.pause();
      sonicMusic.currentTime = 0;
      stopRings();
    }

    if (save) localStorage.setItem(THEME_KEY, mode);
  }

  switchBtn.addEventListener('click', () => {
    const current = localStorage.getItem(THEME_KEY) || 'tech';
    const next = current === 'tech' ? 'sonic' : 'tech';
    setMode(next, true, true);
  });

  const saved = localStorage.getItem(THEME_KEY) || 'tech';
  setMode(saved, false, false);

})();
