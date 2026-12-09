/* ==========================================================================
   THE UNGOBLIN — ANIMATIONS & THREE.JS MAGICAL ATMOSPHERE
   ========================================================================== */

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. THREE.JS MAGICAL PARTICLES & FLOATING PURPLE EMBERS
     ------------------------------------------------------------------------ */
  function initThreeParticles() {
    const canvas = document.getElementById('magic-canvas');
    if (!canvas || typeof THREE === 'undefined' || prefersReducedMotion) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 95 : 190;

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    const palette = [
      new THREE.Color('#9B4DFF'), // Electric Violet
      new THREE.Color('#C59BFF'), // Glowing Lavender
      new THREE.Color('#718DFF'), // Soft Blue
      new THREE.Color('#6427C8')  // Magical Purple
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      speeds[i] = 0.002 + Math.random() * 0.005;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: isMobile ? 0.055 : 0.048,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.35;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };

    if (!isMobile) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let animId;
    function animate() {
      animId = requestAnimationFrame(animate);
      const posAttr = geometry.attributes.position;
      for (let i = 0; i < count; i++) {
        let y = posAttr.getY(i) + speeds[i];
        if (y > 6) y = -6;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;

      particles.rotation.y += (mouseX - particles.rotation.y) * 0.025;
      particles.rotation.x += (-mouseY - particles.rotation.x) * 0.025;

      renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('beforeunload', () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    });
  }

  /* ------------------------------------------------------------------------
     2. 3D BOOK MOUSE TILT EFFECT
     ------------------------------------------------------------------------ */
  function initBookTilt() {
    if (prefersReducedMotion || window.innerWidth < 768) return;
    const stages = document.querySelectorAll('.book-stage');
    stages.forEach((stage) => {
      const book = stage.querySelector('.book-3d-wrapper');
      if (!book) return;

      stage.addEventListener('mousemove', (e) => {
        const rect = stage.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        book.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`;
      });

      stage.addEventListener('mouseleave', () => {
        book.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. MAGNETIC HOVER ON PRIMARY CTA BUTTONS
     ------------------------------------------------------------------------ */
  function initMagneticButtons() {
    if (prefersReducedMotion || window.innerWidth < 768) return;
    document.querySelectorAll('.btn-primary').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.14}px, ${y * 0.14 - 2}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. INTERSECTION OBSERVER SCROLL REVEALS
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initThreeParticles();
    initBookTilt();
    initMagneticButtons();
    initScrollReveals();
  });
})();
