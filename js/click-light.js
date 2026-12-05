const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

window.addEventListener('mousedown', (event) => {
  if (prefersReducedMotion()) return;
  const particles = 8;

  for (let i = 0; i < particles; i++) {
    const p = document.createElement('div');
    p.className = 'click-particle';
    p.setAttribute('aria-hidden', 'true');
    p.style.left = `${event.clientX}px`;
    p.style.top = `${event.clientY}px`;

    document.body.appendChild(p);

    const angle = (Math.PI * 2 * i) / particles;
    const distance = 60;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    requestAnimationFrame(() => {
      p.style.transform = `translate(${x}px, ${y}px)`;
      p.style.opacity = '0';
    });

    setTimeout(() => p.remove(), 200);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  if (prefersReducedMotion()) {
    document.querySelectorAll('video[autoplay]').forEach((video) => {
      video.removeAttribute('autoplay');
      video.pause();
    });
  }

  const images = document.querySelectorAll('.project-image img, .project-image-full img');
  if (!images.length) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox-overlay';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', "Aperçu agrandi de l'image");
  lightbox.setAttribute('aria-hidden', 'true');

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'lightbox-close';
  closeBtn.setAttribute('aria-label', "Fermer l'aperçu agrandi");
  closeBtn.innerHTML = '<span aria-hidden="true">&times;</span>';

  const lightboxImage = document.createElement('img');
  lightboxImage.alt = 'Aperçu agrandi du projet';

  lightbox.appendChild(closeBtn);
  lightbox.appendChild(lightboxImage);
  document.body.appendChild(lightbox);

  let lastFocused = null;

  const openLightbox = (img) => {
    lastFocused = document.activeElement;
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt || 'Aperçu agrandi du projet';
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    setTimeout(() => closeBtn.focus(), 30);
  };

  const closeLightbox = () => {
    if (!lightbox.classList.contains('active')) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  images.forEach((img) => {
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `Agrandir l'image : ${img.alt || 'aperçu du projet'}`);

    img.addEventListener('click', () => openLightbox(img));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(img);
      }
    });
  });

  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLightbox();
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightboxImage) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeLightbox();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      closeBtn.focus();
    }
  });
});
