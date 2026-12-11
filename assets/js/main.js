/**
 * Script interactif Thème Studio Ghibli — Loïc Bracale
 */
(function () {
  "use strict";

  // 1. Menu mobile
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('mobile-nav-active');
      toggleBtn.textContent = document.body.classList.contains('mobile-nav-active') ? '✕' : '☰';
    });
  }

  // 2. Lien actif automatique dans la navigation
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#navmenu a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

  // 3. Bouton retour en haut
  const scrollTopBtn = document.querySelector('.scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 140) {
        scrollTopBtn.classList.add('active');
      } else {
        scrollTopBtn.classList.remove('active');
      }
    });
    scrollTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Apparition douce au défilement
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));

  // 5. Lucioles / Esprits de la forêt flottants
  const particleContainer = document.getElementById('ghibli-particles');
  if (particleContainer) {
    const count = 22;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'ghibli-sparkle';
      const size = Math.random() * 7 + 4;
      dot.style.width = size + 'px';
      dot.style.height = size + 'px';
      dot.style.left = Math.random() * 100 + 'vw';
      dot.style.top = Math.random() * 100 + 'vh';
      dot.style.animationDuration = (Math.random() * 4 + 3.5) + 's';
      dot.style.animationDelay = (Math.random() * 4) + 's';
      particleContainer.appendChild(dot);
    }
  }

  // 6. Interaction amusante sur les Noiraudes (Susuwatari)
  document.querySelectorAll('.soot-sprite-corner').forEach(sprite => {
    sprite.setAttribute('title', 'Coucou ! Petite Noiraude porte-bonheur ✨');
    sprite.addEventListener('click', () => {
      sprite.style.transform = 'translateY(-14px) rotate(360deg) scale(1.3)';
      setTimeout(() => {
        sprite.style.transform = '';
      }, 600);
    });
  });
})();
