/**
 * Main Portfolio Script
 */

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  initProjects();
  initSkills();
  initTimeline();
  initTools();
  initStats();
  initDraggable();
  initProcessCycle();
  initFilterTabs();
  initSmoothScroll();
});

/**
 * Render Projects
 */
function initProjects() {
  const container = document.getElementById('projects');
  if (!container) return;

  const html = PROJECTS.map(project => `
    <article class="project-card fade-in" data-category="${project.category}">
      <div class="project-header">
        <div>
          <div class="project-number">${project.id}</div>
          <h3 class="project-title">${project.title}</h3>
          <span class="project-type">${project.type}</span>
        </div>
      </div>
      <p class="project-description">${project.description}</p>
      <div class="project-tags">
        ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
      </div>
      <ul class="project-features">
        ${project.features.map(feature => `<li>${feature}</li>`).join('')}
      </ul>
    </article>
  `).join('');

  container.innerHTML = html;
}

/**
 * Render Skills
 */
function initSkills() {
  const container = document.getElementById('skillsGrid');
  if (!container) return;

  const html = SKILLS.map(skill => `
    <article class="skill-card fade-in">
      <div class="skill-number">${skill.number}</div>
      <h3 class="skill-title">${skill.title}</h3>
      <p class="skill-description">${skill.description}</p>
      <div class="skill-tools">
        ${skill.tools.map(tool => `<span class="tag">${tool}</span>`).join('')}
      </div>
    </article>
  `).join('');

  container.innerHTML = html;
}

/**
 * Render Timeline
 */
function initTimeline() {
  const container = document.getElementById('timeline');
  if (!container) return;

  const html = JOURNEY.map(item => `
    <article class="timeline-item fade-in">
      <div class="timeline-year">${item.year}</div>
      <div>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-description">${item.description}</p>
      </div>
    </article>
  `).join('');

  container.innerHTML = html;
}

/**
 * Render Tools
 */
function initTools() {
  const container = document.getElementById('toolsList');
  if (!container) return;

  const html = TOOLS.map(tool => 
    `<span class="tool-tag">${tool}</span>`
  ).join('');

  container.innerHTML = html;
}

/**
 * Animated Number Counters
 */
function initStats() {
  const stats = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const target = parseFloat(element.dataset.count);
        const decimals = parseInt(element.dataset.decimals || '0');
        animateNumber(element, target, decimals);
        observer.unobserve(element);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => observer.observe(stat));
}

function animateNumber(element, target, decimals = 0) {
  const duration = 1500;
  const start = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;

    element.textContent = current.toFixed(decimals);

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

/**
 * Draggable Stickers
 */
function initDraggable() {
  const stickers = document.querySelectorAll('[data-draggable]');

  stickers.forEach(sticker => {
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;

    sticker.addEventListener('mousedown', dragStart);
    sticker.addEventListener('mouseup', dragEnd);
    sticker.addEventListener('mousemove', drag);

    sticker.addEventListener('touchstart', dragStart);
    sticker.addEventListener('touchend', dragEnd);
    sticker.addEventListener('touchmove', drag);

    function dragStart(e) {
      if (e.type === 'touchstart') {
        initialX = e.touches[0].clientX - xOffset;
        initialY = e.touches[0].clientY - yOffset;
      } else {
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;
      }

      if (e.target === sticker) {
        isDragging = true;
      }
    }

    function dragEnd(e) {
      initialX = currentX;
      initialY = currentY;
      isDragging = false;
    }

    function drag(e) {
      if (isDragging) {
        e.preventDefault();

        if (e.type === 'touchmove') {
          currentX = e.touches[0].clientX - initialX;
          currentY = e.touches[0].clientY - initialY;
        } else {
          currentX = e.clientX - initialX;
          currentY = e.clientY - initialY;
        }

        xOffset = currentX;
        yOffset = currentY;

        setTranslate(currentX, currentY, sticker);
      }
    }

    function setTranslate(xPos, yPos, el) {
      el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
    }
  });
}

/**
 * Process Cycle Animation
 */
function initProcessCycle() {
  const items = document.querySelectorAll('.process-item');
  if (items.length === 0) return;

  let currentIndex = 0;

  setInterval(() => {
    items.forEach(item => item.classList.remove('active'));
    currentIndex = (currentIndex + 1) % items.length;
    items[currentIndex].classList.add('active');

    // Update step counter
    const stepElement = document.querySelector('.process-step');
    if (stepElement) {
      stepElement.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    }
  }, 2000);
}

/**
 * Filter Tabs
 */
function initFilterTabs() {
  const tabs = document.querySelectorAll('.tab');
  const projects = document.querySelectorAll('.project-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Filter projects
      projects.forEach(project => {
        if (filter === 'all' || project.dataset.category === filter) {
          project.style.display = 'block';
          setTimeout(() => project.classList.add('fade-in'), 10);
        } else {
          project.style.display = 'none';
        }
      });
    });
  });
}

/**
 * Smooth Scroll
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.offsetTop;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Fade In on Scroll
 */
const fadeInObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .skill-card, .timeline-item').forEach(el => {
  fadeInObserver.observe(el);
});

// Log initialization
console.log('✨ Portfolio loaded');
