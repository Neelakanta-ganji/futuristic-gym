import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export class AntigravityEngine {
  constructor() {
    this.lenis = null;
    this.initSmoothScroll();
  }

  initSmoothScroll() {
    this.lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Physics-like ease
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    this.lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      this.lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
  }

  // Magnetic button effect
  makeMagnetic(element) {
    const text = element.querySelector('.magnetic-text') || element;
    
    element.addEventListener('mousemove', (e) => {
      const rect = element.getBoundingClientRect();
      const h = rect.width / 2;
      const w = rect.height / 2;
      const x = e.clientX - rect.left - h;
      const y = e.clientY - rect.top - w;

      gsap.to(element, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.8,
        ease: 'power3.out'
      });
      
      if(text !== element) {
         gsap.to(text, {
          x: x * 0.15,
          y: y * 0.15,
          duration: 0.8,
          ease: 'power3.out'
        });
      }
    });

    element.addEventListener('mouseleave', () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'elastic.out(1, 0.3)'
      });
      if(text !== element) {
         gsap.to(text, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: 'elastic.out(1, 0.3)'
        });
      }
    });
  }

  // Common parallax helper
  addParallax(element, speed = 0.5) {
    gsap.to(element, {
      y: (i, target) => -ScrollTrigger.maxScroll(window) * (parseFloat(target.dataset.speed) || speed),
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  }
}
