// Scroll reveal animation
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  const revealPoint = 100;

  revealElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    
    if (elementTop < windowHeight - revealPoint) {
      element.classList.add('active');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// Filter tag interaction
const filterTags = document.querySelectorAll('.filter-tag');
filterTags.forEach(tag => {
  tag.addEventListener('click', () => {
    filterTags.forEach(t => t.classList.remove('active'));
    tag.classList.add('active');
  });
});

// Image hover effects
const imgWraps = document.querySelectorAll('.img-clip-wrap');
imgWraps.forEach(wrap => {
  wrap.addEventListener('mouseenter', () => {
    wrap.style.filter = 'brightness(1.1)';
  });
  wrap.addEventListener('mouseleave', () => {
    wrap.style.filter = 'brightness(1)';
  });
});

// Parallax effect on hero image
const heroImg = document.querySelector('.hero-img-wrap');
if (heroImg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.3;
    heroImg.style.transform = `translateY(${rate}px) translateY(-50%)`;
  });
}

// Play button interaction
const playBtn = document.querySelector('.play-btn');
if (playBtn) {
  playBtn.addEventListener('click', () => {
    playBtn.style.transform = 'scale(0.9)';
    setTimeout(() => {
      playBtn.style.transform = 'scale(1)';
    }, 200);
  });
}

// Collection row hover effect
const colRows = document.querySelectorAll('.col-row');
colRows.forEach(row => {
  row.addEventListener('mouseenter', () => {
    row.style.background = 'rgba(25, 153, 213, 0.05)';
  });
  row.addEventListener('mouseleave', () => {
    row.style.background = 'transparent';
  });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    navbar.style.backdropFilter = 'blur(10px)';
    navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
  } else {
    navbar.style.background = 'transparent';
    navbar.style.backdropFilter = 'none';
    navbar.style.boxShadow = 'none';
  }
  
  lastScroll = currentScroll;
});

// Pagination dots interaction
const dots = document.querySelectorAll('.dot');
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    dots.forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
  });
});

// Add gradient border on hover for cards
const igniteCards = document.querySelectorAll('.ignite-card');
igniteCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.outline = '2px solid transparent';
    card.style.outlineOffset = '4px';
    card.style.borderImage = 'linear-gradient(to right, #1999D5, #3e9d7c, #3E9D62) 1';
  });
  card.addEventListener('mouseleave', () => {
    card.style.outline = 'none';
    card.style.borderImage = 'none';
  });
});

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  revealOnScroll();
  
  // Add entrance animation to hero
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.opacity = '0';
    setTimeout(() => {
      hero.style.transition = 'opacity 1s ease-out';
      hero.style.opacity = '1';
    }, 100);
  }
});
