/* =============================================================================
   NAV.JS — Navigation behaviour
   =============================================================================
   Handles two things:
   1. Mobile hamburger menu — open/close the full-screen overlay
   2. Active nav link — highlights the current section as you scroll

   HOW TO READ THIS FILE:
   - document.querySelector()    = find the first matching element
   - document.querySelectorAll() = find all matching elements (returns a NodeList)
   - element.classList.toggle()  = add the class if absent, remove if present
   - element.classList.add()     = add a class
   - element.classList.remove()  = remove a class
   - forEach()                   = loop over every item in a list
   ============================================================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ---------------------------------------------------------------------------
  // ELEMENT REFERENCES
  // Cache these so we don't query the DOM repeatedly (performance best practice)
  // ---------------------------------------------------------------------------
  const hamburger   = document.querySelector('.nav-hamburger');
  const mobileMenu  = document.querySelector('.nav-mobile');
  const mobileLinks = document.querySelectorAll('.nav-mobile a');
  const body        = document.body;


  // ---------------------------------------------------------------------------
  // HAMBURGER MENU — Toggle open/close
  // ---------------------------------------------------------------------------
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');   // Returns true if now open
    mobileMenu.classList.toggle('open');

    // Prevent background page from scrolling when menu is open
    // This stops the jarring scroll bleed-through on iOS
    body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close the menu when a nav link inside it is clicked
  // (After clicking a link, the user wants to navigate — not stay on the menu)
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      body.style.overflow = '';
    });
  });

  // Close menu if user presses Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      body.style.overflow = '';
    }
  });


  // ---------------------------------------------------------------------------
  // ACTIVE NAV LINK — Highlights based on current scroll position
  //
  // IntersectionObserver watches when sections enter/leave the viewport.
  // When a section is visible, we highlight its corresponding nav link.
  //
  // rootMargin: '-40% 0px -55% 0px'
  //   = only trigger when the section occupies the middle 5% of the viewport.
  //   This prevents rapid flickering as sections scroll in and out.
  // ---------------------------------------------------------------------------
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      // Remove active class from all links
      navLinks.forEach(a => a.classList.remove('active'));

      // Find the link that points to this section and activate it
      // entry.target.id = the id of the visible section (e.g. "about")
      // [href="#about"] = the nav link for that section
      const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add('active');
    });
  }, {
    rootMargin: '-40% 0px -55% 0px',
  });

  sections.forEach(section => sectionObserver.observe(section));

});
