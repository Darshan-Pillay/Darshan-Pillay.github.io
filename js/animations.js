/* =============================================================================
   ANIMATIONS.JS — GSAP + ScrollTrigger animations
   =============================================================================
   GSAP (GreenSock Animation Platform) is the industry standard for web animation.
   It's used by Stripe, Linear, Vercel, Apple, and most high-quality sites.

   ScrollTrigger is a GSAP plugin that triggers animations based on scroll position.

   HOW TO READ THIS FILE:
   - gsap.from()   = animate FROM these values TO the element's current CSS state
   - gsap.to()     = animate TO these values FROM the element's current CSS state
   - gsap.set()    = instantly set values with no animation
   - duration      = seconds (0.6 = 600ms)
   - ease          = the easing curve (like CSS animation-timing-function)
   - stagger       = delay between each element in a group (creates a cascade effect)
   - scrollTrigger = when to fire (based on scroll position)

   GSAP EASING CHEAT SHEET:
   - "power2.out"    = starts fast, decelerates — feels natural for entrances
   - "power2.inOut"  = slow start, fast middle, slow end — good for transitions
   - "back.out(1.4)" = slight overshoot — adds energy and personality
   - "none"          = linear — good for continuous loops
   ============================================================================= */

// Wait for the DOM to be fully loaded before running any animations
document.addEventListener('DOMContentLoaded', () => {

  // ---------------------------------------------------------------------------
  // GSAP PLUGIN REGISTRATION
  // ScrollTrigger must be registered before it can be used.
  // gsap is available globally because we loaded it via <script> tag in index.html
  // ---------------------------------------------------------------------------
  gsap.registerPlugin(ScrollTrigger);


  // ---------------------------------------------------------------------------
  // HERO SECTION — Entrance animation
  // These fire immediately when the page loads (no scroll trigger).
  // We animate each element in sequence using a timeline.
  //
  // gsap.timeline() = chain animations together in sequence.
  // .from() on a timeline adds to the sequence.
  // ---------------------------------------------------------------------------
  const heroTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

  heroTl
    // Eyebrow text fades up first
    .from('.hero-eyebrow', {
      opacity: 0,
      y: 20,           // Starts 20px below its final position
      duration: 0.6,
    })
    // Name slides up — starts 0.15s after the eyebrow begins (the '-=0.15' overlap)
    .from('h1', {
      opacity: 0,
      y: 30,
      duration: 0.7,
    }, '-=0.15')
    // Subtitle fades in
    .from('.hero-sub', {
      opacity: 0,
      y: 20,
      duration: 0.6,
    }, '-=0.2')
    // CTA buttons stagger in (each 0.1s after the previous)
    .from('.hero-ctas .btn', {
      opacity: 0,
      y: 15,
      duration: 0.5,
      stagger: 0.1,    // First button, then 0.1s later the second button
    }, '-=0.15')
    // Scroll hint fades in last
    .from('.scroll-hint', {
      opacity: 0,
      duration: 0.6,
    }, '-=0.1');


  // ---------------------------------------------------------------------------
  // ABOUT SECTION — Scroll-triggered fade up
  //
  // ScrollTrigger fires when the element enters the viewport.
  // trigger:  which element to watch
  // start:    "top 85%" = fire when the top of the element hits 85% from the top of viewport
  // ---------------------------------------------------------------------------
  gsap.from('#about h2, #about p', {
    opacity: 0,
    y: 30,
    duration: 0.7,
    stagger: 0.12,       // Each paragraph fades in 0.12s after the previous
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#about',
      start: 'top 85%',
    },
  });

  // Tags cascade in after the text
  gsap.from('#about .tag', {
    opacity: 0,
    scale: 0.85,         // Starts slightly smaller — pops into place
    duration: 0.4,
    stagger: 0.05,       // Fast cascade — 50ms between each tag
    ease: 'back.out(1.4)',
    scrollTrigger: {
      trigger: '.about-tags',
      start: 'top 90%',
    },
  });


  // ---------------------------------------------------------------------------
  // EXPERIENCE SECTION — Cards slide up
  // ---------------------------------------------------------------------------
  gsap.from('#experience h2', {
    opacity: 0,
    y: 30,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#experience',
      start: 'top 85%',
    },
  });

  // Each experience card slides up with a stagger
  gsap.from('.exp-card', {
    opacity: 0,
    y: 40,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.exp-card',
      start: 'top 90%',
    },
  });

  // Achievement bullets cascade in once the card is visible
  gsap.from('.exp-highlights li', {
    opacity: 0,
    x: -15,             // Slides in from the left
    duration: 0.5,
    stagger: 0.08,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.exp-highlights',
      start: 'top 90%',
    },
  });


  // ---------------------------------------------------------------------------
  // PROJECTS SECTION — Cards stagger in
  // ---------------------------------------------------------------------------
  gsap.from('#projects h2', {
    opacity: 0,
    y: 30,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#projects',
      start: 'top 85%',
    },
  });

  gsap.from('.project-card', {
    opacity: 0,
    y: 40,
    duration: 0.7,
    stagger: 0.2,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.project-card',
      start: 'top 90%',
    },
  });


  // ---------------------------------------------------------------------------
  // SKILLS SECTION — Grid items cascade in
  // ---------------------------------------------------------------------------
  gsap.from('#skills h2', {
    opacity: 0,
    y: 30,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#skills',
      start: 'top 85%',
    },
  });

  gsap.from('.skill-group', {
    opacity: 0,
    y: 30,
    scale: 0.97,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.skills-grid',
      start: 'top 88%',
    },
  });


  // ---------------------------------------------------------------------------
  // GITHUB SECTION
  // ---------------------------------------------------------------------------
  gsap.from('.github-card', {
    opacity: 0,
    y: 30,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.github-card',
      start: 'top 88%',
    },
  });


  // ---------------------------------------------------------------------------
  // CONTACT SECTION
  // ---------------------------------------------------------------------------
  gsap.from('#contact h2, #contact .contact-sub', {
    opacity: 0,
    y: 25,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 85%',
    },
  });

  gsap.from('.contact-link', {
    opacity: 0,
    y: 20,
    duration: 0.5,
    stagger: 0.1,
    ease: 'back.out(1.2)',
    scrollTrigger: {
      trigger: '.contact-links',
      start: 'top 90%',
    },
  });


  // ---------------------------------------------------------------------------
  // NAV — Compress on scroll
  // When the user scrolls down, the nav padding shrinks slightly.
  // This is a subtle but polished touch used on many professional sites.
  // ---------------------------------------------------------------------------
  ScrollTrigger.create({
    start: 'top -80',      // Fire when page scrolls 80px down
    onEnter: () => {
      // Add a class that we can use to apply compressed styles via CSS if needed
      document.querySelector('nav').classList.add('scrolled');
      gsap.to('nav', { padding: '0.65rem 2rem', duration: 0.3 });
    },
    onLeaveBack: () => {
      // User scrolled back to the top — restore original padding
      document.querySelector('nav').classList.remove('scrolled');
      gsap.to('nav', { padding: '1rem 2rem', duration: 0.3 });
    },
  });

});
