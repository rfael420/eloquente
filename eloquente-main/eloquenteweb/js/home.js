let currentSlideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.carousel-dot');
const totalSlides = slides.length;
let autoPlayInterval = null;
let progressInterval = null;
let isTransitioning = false;
const autoPlayDelay = 5000; // 5 seconds

// Create progress bar
function createProgressBar() {
    const hero = document.querySelector('.hero');
    const progressBar = document.createElement('div');
    progressBar.className = 'carousel-progress';
    progressBar.style.width = '0%';
    hero.appendChild(progressBar);
    return progressBar;
}

const progressBar = createProgressBar();

// Initialize carousel
function showSlide(index, direction = 1) {
    if (isTransitioning) return;
    isTransitioning = true;

    // Remove all classes from slides
    slides.forEach(slide => {
        slide.classList.remove('active', 'prev', 'next');
    });
    dots.forEach(dot => dot.classList.remove('active'));

    // Ensure index is within bounds
    if (index >= totalSlides) {
        currentSlideIndex = 0;
    } else if (index < 0) {
        currentSlideIndex = totalSlides - 1;
    } else {
        currentSlideIndex = index;
    }

    // Update slide classes based on position
    slides.forEach((slide, i) => {
        if (i === currentSlideIndex) {
            slide.classList.add('active');
        } else if (i === currentSlideIndex - 1 || (currentSlideIndex === 0 && i === totalSlides - 1)) {
            slide.classList.add('prev');
        } else if (i === currentSlideIndex + 1 || (currentSlideIndex === totalSlides - 1 && i === 0)) {
            slide.classList.add('next');
        }
    });

    // Add active class to current dot
    dots[currentSlideIndex].classList.add('active');

    // Reset progress bar
    progressBar.style.width = '0%';
    startProgressBar();

    // Reset transition lock after animation completes
    setTimeout(() => {
        isTransitioning = false;
    }, 800);
}

// Progress bar animation
function startProgressBar() {
    if (progressInterval) {
        clearInterval(progressInterval);
    }
    
    let width = 0;
    const increment = 100 / (autoPlayDelay / 50); // Update every 50ms
    
    progressInterval = setInterval(() => {
        if (width >= 100) {
            width = 0;
            clearInterval(progressInterval);
        } else {
            width += increment;
            progressBar.style.width = width + '%';
        }
    }, 50);
}

// Change slide function
function changeSlide(direction) {
    if (isTransitioning) return;
    const nextIndex = currentSlideIndex + direction;
    showSlide(nextIndex, direction);
}

// Go to specific slide
function currentSlide(index) {
    if (isTransitioning) return;
    const targetIndex = index - 1;
    const direction = targetIndex > currentSlideIndex ? 1 : -1;
    showSlide(targetIndex, direction);
}

// Auto-play carousel
function autoPlay() {
    if (!isTransitioning) {
        changeSlide(1);
    }
}

// Start auto-play
function startAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
    }
    autoPlayInterval = setInterval(autoPlay, autoPlayDelay);
    startProgressBar();
}

// Stop auto-play
function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
    }
    if (progressInterval) {
        clearInterval(progressInterval);
    }
    progressBar.style.width = '0%';
}

// Initialize carousel on page load
function initCarousel() {
    showSlide(0);
    startAutoPlay();
}

// Pause auto-play on hover
const carouselContainer = document.querySelector('.carousel-container');
carouselContainer.addEventListener('mouseenter', () => {
    stopAutoPlay();
});

// Resume auto-play when mouse leaves
carouselContainer.addEventListener('mouseleave', () => {
    startAutoPlay();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        e.preventDefault();
        changeSlide(-1);
        stopAutoPlay();
        setTimeout(startAutoPlay, autoPlayDelay);
    } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        changeSlide(1);
        stopAutoPlay();
        setTimeout(startAutoPlay, autoPlayDelay);
    }
});

// Touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

carouselContainer.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

carouselContainer.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next slide
            changeSlide(1);
        } else {
            // Swipe right - previous slide
            changeSlide(-1);
        }
        stopAutoPlay();
        setTimeout(startAutoPlay, autoPlayDelay);
    }
}

// Add event listeners
function setupEventListeners() {
    // Add click handlers to arrows
    const prevArrow = document.querySelector('.carousel-arrow.prev');
    const nextArrow = document.querySelector('.carousel-arrow.next');

    if (prevArrow) {
        prevArrow.addEventListener('click', () => {
            changeSlide(-1);
            stopAutoPlay();
            setTimeout(startAutoPlay, autoPlayDelay);
        });
    }

    if (nextArrow) {
        nextArrow.addEventListener('click', () => {
            changeSlide(1);
            stopAutoPlay();
            setTimeout(startAutoPlay, autoPlayDelay);
        });
    }

    // Add click animation to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide(index + 1);
            stopAutoPlay();
            setTimeout(startAutoPlay, autoPlayDelay);
        });
    });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setupEventListeners();
        initCarousel();
    });
} else {
    setupEventListeners();
    initCarousel();
}

// Make functions globally accessible for backwards compatibility
window.changeSlide = changeSlide;
window.currentSlide = currentSlide;

