// Animation Engine using GSAP
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Initialize Lenis Smooth Scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Export scroll instance for other scripts
window.smoothScroll = lenis;

// Preloader Animation
function initLoader() {
    const loader = document.getElementById('loader');
    const progress = document.getElementById('loader-progress');
    const loaderText = document.getElementById('loader-text');
    
    let width = 0;
    const interval = setInterval(() => {
        width += Math.random() * 10;
        if (width >= 100) {
            width = 100;
            clearInterval(interval);
            
            // Finish loader
            const tl = gsap.timeline();
            tl.to(progress, { width: '100%', duration: 0.5 })
              .to(loaderText, { text: "System Ready.", duration: 0.3 })
              .to(loader, { 
                  yPercent: -100, 
                  duration: 0.8, 
                  ease: "power4.inOut",
                  onComplete: () => {
                      loader.style.display = 'none';
                      initHeroAnimations();
                  }
              });
        }
        progress.style.width = width + '%';
    }, 100);
}

// Hero Animations
function initHeroAnimations() {
    const tl = gsap.timeline();
    
    tl.from("#navbar", {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })
    .from(".hero-content > *", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    }, "-=0.5")
    .from(".hero-visual .bento-card", {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "back.out(1.7)"
    }, "-=1");

    // Floating animation for hero cards
    gsap.to(".hero-visual .bento-card", {
        y: "random(-20, 20)",
        x: "random(-10, 10)",
        rotation: "random(-2, 2)",
        duration: "random(2, 4)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
            each: 0.5,
            from: "random"
        }
    });
}

// Navbar Scroll Effect
function initNavbarScroll() {
    const nav = document.getElementById('navbar');
    
    ScrollTrigger.create({
        start: 'top -80',
        onUpdate: (self) => {
            if (self.direction === 1) {
                nav.classList.add('bg-dark-bg/80', 'backdrop-blur-xl', 'border-b', 'border-white/10', 'py-4');
                nav.classList.remove('py-6');
            } else {
                if (self.progress === 0) {
                    nav.classList.remove('bg-dark-bg/80', 'backdrop-blur-xl', 'border-b', 'border-white/10', 'py-4');
                    nav.classList.add('py-6');
                }
            }
        }
    });
}

// Global Reveal Animations
function initScrollReveals() {
    const revealElements = document.querySelectorAll('.reveal');
    
    revealElements.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });
}

// Initialize Tilt Effect
function initTilt() {
    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
    });
}

// Magnetic Button Effect
function initMagneticButtons() {
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });
}

// Export initialization functions
window.animations = {
    initLoader,
    initNavbarScroll,
    initScrollReveals,
    initTilt,
    initMagneticButtons
};
