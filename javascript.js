document.getElementById("home").addEventListener("click", function () {
  document.getElementById("projects").classList.remove("active");
  document.getElementById("home").classList.add("active");
});

document.getElementById("projects").addEventListener("click", function () {
  document.getElementById("home").classList.remove("active");
  document.getElementById("projects").classList.add("active");
});

// --- Infinite Carousel Implementation ---
function initInfiniteCarousel(gallery, track) {
  if (!gallery || !track) return;

  const originalItems = Array.from(track.children);
  const itemHTMLs = originalItems.map(item => item.outerHTML);
  const singleSetHTML = itemHTMLs.join('');

  let setWidth = 0;
  let currentX = 0;
  let speed = 1;
  let isHovering = false;
  let isDragging = false;
  let startX = 0;
  let dragX = 0;

  const updateLayout = () => {
    track.innerHTML = singleSetHTML;
    const firstItem = track.children[0];
    if (!firstItem) return;

    const itemWidth = firstItem.getBoundingClientRect().width;
    const gap = 20;
    setWidth = (itemWidth + gap) * originalItems.length;

    const copiesNeeded = Math.ceil((window.innerWidth * 3) / setWidth);
    let finalHTML = '';
    for (let i = 0; i < copiesNeeded; i++) {
      finalHTML += singleSetHTML;
    }
    track.innerHTML = finalHTML;

    if (currentX > 0) currentX = 0;
    if (currentX < -setWidth) currentX = -setWidth;
  };

  updateLayout();
  window.addEventListener('resize', updateLayout);

  function update() {
    if (isDragging) {
      currentX += dragX;
      dragX = 0;
    } else if (isHovering) {
      // Stay still
    } else {
      currentX -= speed;
    }

    if (currentX <= -setWidth) {
      currentX += setWidth;
    } else if (currentX > 0) {
      currentX -= setWidth;
    }

    track.style.transform = `translateX(${currentX}px)`;
    requestAnimationFrame(update);
  }

  gallery.addEventListener('mouseenter', () => {
    isHovering = true;
  });

  gallery.addEventListener('mouseleave', () => {
    isHovering = false;
  });

  let downX = 0;
  let downY = 0;
  let dragged = false;

  gallery.addEventListener('mousedown', (e) => {
    dragged = false;
    isDragging = true;
    startX = e.clientX;
    downX = e.clientX;
    downY = e.clientY;
    gallery.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    dragX = e.clientX - startX;
    startX = e.clientX;
    if (Math.abs(e.clientX - downX) > 6 || Math.abs(e.clientY - downY) > 6) {
      dragged = true;
    }
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
    }
    gallery.style.cursor = 'grab';
  });

  gallery.addEventListener('click', (e) => {
    if (dragged) return;
    if (e.target.tagName === 'IMG' && e.target.closest('.third-gallery-item')) {
      const modal = document.getElementById('gallery-modal');
      const modalImg = modal && modal.querySelector('.gallery-modal-img');
      if (modal && modalImg) {
        modalImg.src = e.target.src;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }
  });

  requestAnimationFrame(update);
}

// Initialize carousels for all galleries
const galleries = document.querySelectorAll('.third-gallery');
galleries.forEach(gallery => {
  const track = gallery.querySelector('.third-gallery-track');
  if (track) initInfiniteCarousel(gallery, track);
});

// --- Typewriter Effect Implementation ---
function initTypewriter(elementId, words, loop = true) {
  const wordElement = document.getElementById(elementId);
  if (!wordElement) return;

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const typeSpeed = 70;
  const deleteSpeed = 40;
  const waitTime = 2000;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      wordElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        if (loop) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(type, typeSpeed);
        }
      } else {
        setTimeout(type, deleteSpeed);
      }
    } else {
      wordElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentWord.length) {
        if (loop) {
          isDeleting = true;
          setTimeout(type, waitTime);
        }
      } else {
        setTimeout(type, typeSpeed);
      }
    }
  }

  type();
}

// Initialize typewriters
initTypewriter("typewriter-word-hero", ["K2K!"], false);
initTypewriter("typewriter-word-about", ["Únicos", "Internacionais", "Corporativos", "Residenciais"], true);

// --- Banner Rotation Implementation ---
function initBannerRotation() {
  const bg1 = document.getElementById("banner-bg-1");
  const bg2 = document.getElementById("banner-bg-2");
  if (!bg1 || !bg2) return;

  const banners = [
    "url('./imgs/Hall.png')",
    "url('../FOTOS/googlek2k.png')",
    "url('../FOTOS/BANNER3.png')",
  ];

  let currentBannerIndex = 0;
  let activeBg = bg1;
  let inactiveBg = bg2;

  // Set initial image
  activeBg.style.backgroundImage = banners[currentBannerIndex];
  activeBg.style.opacity = "1";
  inactiveBg.style.opacity = "0";

  setInterval(() => {
    currentBannerIndex = (currentBannerIndex + 1) % banners.length;

    // Update inactive background image
    inactiveBg.style.backgroundImage = banners[currentBannerIndex];

    // Crossfade
    activeBg.style.opacity = "0";
    inactiveBg.style.opacity = "1";

    // Swap roles
    [activeBg, inactiveBg] = [inactiveBg, activeBg];
  }, 5000);
}

initBannerRotation();

// --- Scroll Down Implementation ---
function scrollToSecondPage(e) {
  if (e) e.preventDefault();
  document.getElementById("secondpage").scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}

document.getElementById("scroll-down").addEventListener("click", scrollToSecondPage);
document.getElementById("about-us").addEventListener("click", scrollToSecondPage);

// --- Intersection Observer for Animations ---
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fadeInUp').forEach(el => observer.observe(el));
});

// --- Scroll Down Implementation ---
function scrollToSecondPage(e) {
  if (e) e.preventDefault();
  document.getElementById("secondpage").scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}

document.getElementById("scroll-down").addEventListener("click", scrollToSecondPage);
document.getElementById("about-us").addEventListener("click", scrollToSecondPage);

// --- Intersection Observer for Animations ---
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fadeInUp').forEach(el => observer.observe(el));
});

// --- Floating Buttons Entrance Animation ---
document.addEventListener('DOMContentLoaded', () => {
    const icons = document.querySelectorAll('.icon-content');

    icons.forEach((icon, index) => {
        icon.style.opacity = '0';
        icon.style.transform = 'translateY(20px)';
        icon.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';

        setTimeout(() => {
            icon.style.opacity = '1';
            icon.style.transform = 'translateY(0)';
        }, 100 * index + 500);
    });
});

// --- Gallery Modal ---
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('gallery-modal');
    const modalImg = modal.querySelector('.gallery-modal-img');
    const modalClose = modal.querySelector('.gallery-modal-close');

    if (!modal || !modalImg) return;

    document.querySelectorAll('.third-gallery-item img').forEach(img => {
        img.draggable = false;
    });

    // Close modal
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    modalClose.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
});
