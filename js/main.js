/**
 * Main Application Entry Point
 * Initializes all components and interactions
 */

class PortfolioApp {
  constructor() {
    this.animController = new AnimationController();
    this.init();
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setup());
    } else {
      this.setup();
    }
  }

  setup() {
    console.log('🚀 Portfolio initialized');
    
    // Initialize all components
    this.setupHero();
    this.setupStats();
    this.setupMarquee();
    this.setupStory();
    this.setupProjects();
    this.setupSkills();
    this.setupJourney();
    this.setupContact();
    this.setupNavigation();
    this.setupInteractions();
    this.setupScrollAnimations();
    
    // Initialize global controllers
    new CursorController();
    new ProgressBar(document.getElementById('progressBar'));
  }

  /**
   * Hero Section
   */
  setupHero() {
    const heroTop = document.getElementById('heroTop');
    const heroBottom = document.getElementById('heroBottom');
    const portrait = document.getElementById('portrait');
    
    if (heroTop && heroBottom) {
      this.animController.splitText(heroTop, 'YUG', 0.2);
      this.animController.splitText(heroBottom, 'GOTHWAL', 0.5);
    }
    
    // Parallax effect on scroll
    if (!this.animController.reducedMotion) {
      window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        if (scrollY < window.innerHeight * 1.2) {
          if (heroTop) {
            heroTop.style.transform = `translateX(${scrollY * 0.35}px)`;
          }
          if (heroBottom) {
            heroBottom.style.transform = `translateX(${-scrollY * 0.3}px)`;
          }
          if (portrait) {
            portrait.style.transform = `translateY(${-scrollY * 0.12}px) rotate(${scrollY * 0.01}deg)`;
          }
        }
      }, { passive: true });
    }
  }

  /**
   * Stats Section - Number counters
   */
  setupStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const element = entry.target;
            const target = parseFloat(element.dataset.count);
            const decimals = parseInt(element.dataset.decimals || '0');
            
            this.animController.animateNumber(element, target, decimals);
            observer.unobserve(element);
          }
        });
      },
      { threshold: 0.4 }
    );
    
    statNumbers.forEach(stat => observer.observe(stat));
  }

  /**
   * Marquee Section
   */
  setupMarquee() {
    const marquee = document.getElementById('marquee');
    if (!marquee) return;
    
    // Generate marquee content (4 repetitions for seamless loop)
    const content = Array(4)
      .fill(TECH_STACK)
      .flat()
      .map((tech, index) => `<span>${tech}</span>`)
      .join('');
    
    marquee.innerHTML = content;
    
    // Initialize marquee scroller
    new MarqueeScroller(marquee);
  }

  /**
   * Story Section - Word fade animation
   */
  setupStory() {
    const storyText = document.getElementById('storyText');
    if (!storyText) return;
    
    // Split into words
    const words = storyText.textContent.trim().split(' ');
    storyText.innerHTML = words.map(word => `<span>${word}</span>`).join(' ');
    
    const wordElements = [...storyText.querySelectorAll('span')];
    this.animController.fadeInWords(storyText, wordElements);
  }

  /**
   * Projects Section
   */
  setupProjects() {
    const projectStack = document.getElementById('projectStack');
    if (!projectStack) return;
    
    // Generate project cards
    const html = PROJECTS.map((project, index) => `
      <article 
        class="project-card" 
        style="background: ${project.color}; top: calc(11vh + ${index * 22}px)"
        data-cursor
      >
        <div class="project-left">
          <div>
            <div class="project-tags">
              <span class="project-tag">${project.id}</span>
              <span class="project-tag">${project.type}</span>
            </div>
            <h3 class="project-title">${project.title}</h3>
          </div>
          <div>
            <ul class="project-features">
              ${project.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <small class="project-tech">${project.tech}</small>
          </div>
        </div>
        <div class="project-right">
          ${project.svg}
        </div>
      </article>
    `).join('');
    
    projectStack.innerHTML = html;
    
    // Setup stacking animation
    const cards = [...projectStack.querySelectorAll('.project-card')];
    
    if (!this.animController.reducedMotion) {
      window.addEventListener('scroll', () => {
        this.animController.scaleStackedCards(cards);
      }, { passive: true });
    }
  }

  /**
   * Skills Section
   */
  setupSkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    if (!skillsGrid) return;
    
    // Generate skill cards
    const html = SKILLS.map(skill => `
      <div class="skill-card" tabindex="0" style="background: ${skill.color}">
        <h3 class="skill-title">${skill.category}</h3>
        <div>
          <p class="skill-hint">Hover to see the tools</p>
          <ul class="skill-tools">
            ${skill.tools.map(tool => `<li>${tool}</li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');
    
    skillsGrid.innerHTML = html;
  }

  /**
   * Journey / Timeline Section
   */
  setupJourney() {
    const timeline = document.getElementById('timeline');
    if (!timeline) return;
    
    // Generate timeline items
    const html = JOURNEY.map(item => `
      <div class="timeline-item">
        <div class="timeline-year">${item.year}</div>
        <div>
          <h3 class="timeline-title">${item.title}</h3>
          <p class="timeline-description">${item.description}</p>
        </div>
      </div>
    `).join('');
    
    timeline.innerHTML = html;
    
    // Setup scroll activation
    const items = [...timeline.querySelectorAll('.timeline-item')];
    this.animController.activateTimelineItems(items);
  }

  /**
   * Contact Section
   */
  setupContact() {
    const watermark = document.getElementById('watermark');
    if (!watermark) return;
    
    // Generate watermark letters
    const letters = [...'GOTHWAL'];
    watermark.innerHTML = letters.map(letter => `<i>${letter}</i>`).join('');
    
    // Apply letter hover effect
    const letterElements = [...watermark.querySelectorAll('i')];
    this.animController.applyLetterHover(watermark, letterElements);
  }

  /**
   * Navigation
   */
  setupNavigation() {
    const navLinks = [...document.querySelectorAll('.nav-link')];
    const sections = navLinks.map(link => {
      const href = link.getAttribute('href');
      return document.querySelector(href);
    }).filter(Boolean);
    
    if (navLinks.length > 0 && sections.length > 0) {
      new NavigationTracker(navLinks, sections);
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  /**
   * Interactive Effects
   */
  setupInteractions() {
    // Magnetic effect for buttons and links
    const magneticElements = document.querySelectorAll('[data-magnetic]');
    magneticElements.forEach(element => {
      this.animController.applyMagneticEffect(element);
    });
  }

  /**
   * Scroll-based Animations
   */
  setupScrollAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);
    
    // Apply to sections that need fade-in
    const animatedSections = document.querySelectorAll('.section-header');
    animatedSections.forEach(section => {
      section.style.opacity = '0';
      section.style.transform = 'translateY(30px)';
      section.style.transition = 'opacity 0.6s, transform 0.6s';
      observer.observe(section);
    });
  }
}

// Initialize app when script loads
const app = new PortfolioApp();

// Handle external link security
document.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (link && link.hostname !== window.location.hostname) {
    link.setAttribute('rel', 'noopener noreferrer');
  }
});

// Handle theme switching (optional)
function toggleTheme() {
  const root = document.documentElement;
  const currentTheme = root.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  root.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// Load saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);
}

// Performance monitoring (development only)
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
  window.addEventListener('load', () => {
    if (window.performance && window.performance.timing) {
      const timing = window.performance.timing;
      const loadTime = timing.loadEventEnd - timing.navigationStart;
      console.log(`⚡ Page loaded in ${loadTime}ms`);
    }
  });
}

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PortfolioApp };
}
