import './style.css';
import { AntigravityEngine } from './AntigravityEngine.js';
import { gsap } from 'gsap';

document.addEventListener('DOMContentLoaded', () => {
  const engine = new AntigravityEngine();
  
  // Apply magnetic effect to all buttons and nav links
  document.querySelectorAll('.magnetic-btn, .nav-links a').forEach(el => {
    engine.makeMagnetic(el);
  });

  // Cursor Spotlight
  const cursorGlow = document.querySelector('.cursor-glow');
  if(cursorGlow) {
    window.addEventListener('mousemove', (e) => {
      gsap.to(cursorGlow, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: 'power3.out'
      });
    });
  }

  // Ripple Effect
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.width = ripple.style.height = `${Math.max(rect.width, rect.height)}px`;
      ripple.style.marginLeft = ripple.style.marginTop = `-${Math.max(rect.width, rect.height) / 2}px`;
      
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Hero Animation Timeline
  const tl = gsap.timeline({ paused: true });
  
  // Fade in nav
  tl.from('.navbar', {
    y: -100,
    opacity: 0,
    duration: 1,
    ease: 'power4.out'
  });

  // Animate hero title words
  tl.from('.title-line', {
    y: 100,
    opacity: 0,
    duration: 1.2,
    stagger: 0.15,
    ease: 'power4.out',
    clearProps: 'all'
  }, "-=0.5");

  tl.from('.hero-subtitle', {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
  }, "-=0.8");

  tl.from('.hero-ctas .magnetic-btn', {
    y: 50,
    scale: 0.9,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'back.out(1.5)'
  }, "-=0.6");

  // Floating elements parallax mapping
  document.querySelectorAll('.float-el').forEach(el => {
    engine.addParallax(el, el.dataset.speed || 0.5);
  });

  // Floating elements drifting animation
  gsap.to('.el-1', {
    x: 100,
    y: 50,
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
  
  gsap.to('.el-2', {
    x: -80,
    y: -100,
    duration: 12,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  // Initialize Lucide icons
  import('lucide').then(({ createIcons, Dumbbell, Activity, Users, MapPin, Check, X, Mail, Maximize, Menu }) => {
    createIcons({
      icons: { Dumbbell, Activity, Users, MapPin, Check, X, Mail, Maximize, Menu }
    });
  });

  // Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('nav-active');
    });
    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('nav-active');
      });
    });
  }

  // Smooth Scrolling for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if(targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Billing Toggle
  const toggleWrapper = document.getElementById('billing-toggle')?.parentElement;
  if(toggleWrapper) {
    toggleWrapper.addEventListener('click', () => {
      toggleWrapper.classList.toggle('yearly');
      const isYearly = toggleWrapper.classList.contains('yearly');
      
      document.querySelectorAll('.amount').forEach(el => {
        const targetVal = isYearly ? el.dataset.yearly : el.dataset.monthly;
        
        gsap.to(el, {
          innerHTML: targetVal,
          duration: 0.5,
          snap: { innerHTML: 1 },
          ease: "power2.out"
        });
      });
    });
  }

  // Handle Loader
  gsap.to('#loader', {
    opacity: 0,
    duration: 1.5,
    delay: 0.5,
    ease: 'power3.inOut',
    onComplete: () => {
        document.getElementById('loader').style.display = 'none';
      tl.play(); // Play Hero animation now
    }
  });

  // Particle System Hero Background
  const canvas = document.getElementById('particles-bg');
  if(canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particlesArray = [];
    const numberOfParticles = 50;
    
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.fillStyle = `rgba(0, 240, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }
    
    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      requestAnimationFrame(animateParticles);
    }
    animateParticles();

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

  // Cinematic Scroll animations for generic elements (fade-up, fade-left)
  document.querySelectorAll('[data-scroll="fade-up"]').forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
      },
      y: 60,
      scale: 0.95,
      opacity: 0,
      filter: "blur(10px)",
      duration: 1.2,
      delay: parseFloat(el.dataset.delay) || 0,
      ease: 'power3.out'
    });
  });

  document.querySelectorAll('[data-scroll="fade-left"]').forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
      },
      x: 60,
      scale: 0.95,
      opacity: 0,
      filter: "blur(10px)",
      duration: 1.2,
      delay: parseFloat(el.dataset.delay) || 0,
      ease: 'power3.out'
    });
  });

  // Animated Counters
  document.querySelectorAll('.counter').forEach(counter => {
    const target = parseInt(counter.dataset.target);
    gsap.to(counter, {
      scrollTrigger: {
        trigger: counter,
        start: "top 85%",
      },
      innerHTML: target,
      duration: 2,
      ease: 'power2.out',
      snap: { innerHTML: 1 },
      onUpdate: function() {
        if(target >= 1000 || target === 50) { // For big numbers
           counter.innerHTML = Math.round(this.targets()[0].innerHTML) + '+';
        } else {
           counter.innerHTML = Math.round(this.targets()[0].innerHTML);
        }
      }
    });
  });

  // 3D Tilt effect for program cards
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.5,
        ease: 'power2.out'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.8,
        ease: 'elastic.out(1, 0.3)'
      });
    });
  });

});
