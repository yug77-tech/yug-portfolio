/**
 * Animation Utilities
 * Smooth, performant animations and interactions
 */

class AnimationController {
  constructor() {
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.raf = null;
    this.scrollY = window.scrollY;
    this.velocity = 0;
    this.targetY = 0;
  }

  /**
   * Smooth number counter animation
   */
  animateNumber(element, target, decimals = 0, duration = 1400) {
    if (this.reducedMotion) {
      element.textContent = target.toFixed(decimals);
      return;
    }

    const start = performance.now();
    
    const step = (timestamp) => {
      const elapsed = timestamp - start;
      const progress = Math.min(1, elapsed / duration);
      
      // Easing function: cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      
      element.textContent = value.toFixed(decimals);
      
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    
    requestAnimationFrame(step);
  }

  /**
   * Fade in words sequentially
   */
  fadeInWords(element, wordElements) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const rect = entry.boundingClientRect;
            const viewportHeight = window.innerHeight;
            
            const progress = Math.min(
              1,
              Math.max(
                0,
                (viewportHeight * 0.85 - rect.top) / (rect.height + viewportHeight * 0.35)
              )
            );
            
            wordElements.forEach((word, index) => {
              const threshold = index / wordElements.length;
              word.style.opacity = progress * 1.25 > threshold ? '1' : '0.15';
            });
          }
        });
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] }
    );
    
    observer.observe(element);
  }

  /**
   * Scale effect for stacked cards
   */
  scaleStackedCards(cards) {
    cards.forEach((card, index) => {
      const nextCard = cards[index + 1];
      if (!nextCard) return;
      
      const rect = nextCard.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const offset = viewportHeight * 0.11 + (index + 1) * 22;
      
      const scale = Math.min(
        1,
        Math.max(0, 1 - (rect.top - offset) / (viewportHeight * 0.7))
      );
      
      card.style.transform = `scale(${1 - 0.07 * scale})`;
    });
  }

  /**
   * Activate timeline items on scroll
   */
  activateTimelineItems(items) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.4 }
    );
    
    items.forEach(item => observer.observe(item));
  }

  /**
   * Magnetic effect for interactive elements
   */
  applyMagneticEffect(element, strength = 0.3) {
    if (this.reducedMotion) return;

    element.addEventListener('pointermove', (e) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength * 1.3;
      
      element.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    });
    
    element.addEventListener('pointerleave', () => {
      element.style.transform = '';
    });
  }

  /**
   * Letter hover effect for watermark
   */
  applyLetterHover(container, letters) {
    if (this.reducedMotion) return;

    container.addEventListener('pointermove', (e) => {
      const x = e.clientX;
      
      letters.forEach(letter => {
        const rect = letter.getBoundingClientRect();
        const letterCenterX = rect.left + rect.width / 2;
        const distance = Math.abs(x - letterCenterX);
        const influence = Math.max(0, 1 - distance / 260);
        
        const translateY = -influence * influence * 60;
        letter.style.transform = `translateY(${translateY}px)`;
      });
    });
  }

  /**
   * Smooth parallax effect
   */
  parallax(element, speed = 0.3) {
    if (this.reducedMotion) return;
    
    const offset = this.scrollY * speed;
    element.style.transform = `translateY(${offset}px)`;
  }

  /**
   * Split text into animated characters
   */
  splitText(element, text, delay = 0.2) {
    const chars = [...text];
    const html = chars.map((char, index) => {
      const animationDelay = delay + index * 0.06;
      return `<span><i style="animation-delay: ${animationDelay}s">${char}</i></span>`;
    }).join('');
    
    element.innerHTML = html;
  }
}

// Cursor controller
class CursorController {
  constructor() {
    this.cursor = document.getElementById('cursor');
    if (!this.cursor) return;
    
    this.mouseX = 0;
    this.mouseY = 0;
    this.currentX = 0;
    this.currentY = 0;
    
    this.init();
  }

  init() {
    // Track mouse position
    window.addEventListener('pointermove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });
    
    // Handle hover states
    const hoverElements = document.querySelectorAll(
      '[data-magnetic], [data-cursor], .skill-card, .project-card, .contact-link, .nav-link'
    );
    
    hoverElements.forEach(element => {
      element.addEventListener('pointerenter', () => {
        this.cursor.classList.add('large');
      });
      
      element.addEventListener('pointerleave', () => {
        this.cursor.classList.remove('large');
      });
    });
    
    // Animate cursor position
    this.animate();
  }

  animate() {
    // Smooth follow with easing
    this.currentX += (this.mouseX - this.currentX) * 0.25;
    this.currentY += (this.mouseY - this.currentY) * 0.25;
    
    this.cursor.style.transform = `translate(${this.currentX}px, ${this.currentY}px)`;
    
    requestAnimationFrame(() => this.animate());
  }
}

// Scroll progress bar
class ProgressBar {
  constructor(element) {
    this.bar = element;
    if (!this.bar) return;
    
    this.update();
    window.addEventListener('scroll', () => this.update(), { passive: true });
  }

  update() {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress = window.scrollY / scrollHeight;
    this.bar.style.transform = `scaleX(${scrollProgress})`;
  }
}

// Marquee scroller
class MarqueeScroller {
  constructor(element, speed = 1.2) {
    this.element = element;
    this.speed = speed;
    this.offset = 0;
    this.velocity = 0;
    this.lastScrollY = window.scrollY;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (this.reducedMotion) {
      this.speed = 0;
    }
    
    this.animate();
  }

  animate() {
    const currentScrollY = window.scrollY;
    const scrollDelta = currentScrollY - this.lastScrollY;
    this.lastScrollY = currentScrollY;
    
    // Add scroll velocity to movement
    this.velocity += scrollDelta * 0.5;
    this.velocity *= 0.95; // Damping
    
    this.offset -= this.speed + this.velocity;
    
    // Loop seamlessly
    const width = this.element.scrollWidth / 4;
    if (this.offset < -width) {
      this.offset += width;
    }
    if (this.offset > 0) {
      this.offset -= width;
    }
    
    this.element.style.transform = `translateX(${this.offset}px)`;
    
    requestAnimationFrame(() => this.animate());
  }
}

// Navigation active state tracker
class NavigationTracker {
  constructor(navLinks, sections) {
    this.navLinks = navLinks;
    this.sections = sections;
    
    window.addEventListener('scroll', () => this.update(), { passive: true });
    this.update();
  }

  update() {
    const viewportCenter = window.innerHeight * 0.5;
    
    this.sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      const isActive = rect.top < viewportCenter && rect.bottom > viewportCenter;
      
      this.navLinks[index].classList.toggle('active', isActive);
    });
  }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AnimationController,
    CursorController,
    ProgressBar,
    MarqueeScroller,
    NavigationTracker
  };
}
