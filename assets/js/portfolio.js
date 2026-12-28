(() => {
  const menu = document.querySelector('.menu-toggle');
  const panel = document.querySelector('.mobile-nav');
  const overlay = document.querySelector('.menu-overlay');
  function toggleMenu(open) {
    panel.hidden = !open; overlay.hidden = !open;
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if(open) panel.querySelector('a').focus();
  }
  menu.addEventListener('click', () => toggleMenu(panel.hidden));
  overlay.addEventListener('click', () => toggleMenu(false));
  panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  window.addEventListener('resize', () => {if (window.innerWidth > 992) toggleMenu(false);});
  document.querySelectorAll('[data-project]').forEach(card => {
    const buttons = card.querySelectorAll('.project-toggle,.project-art');
    const reveal = card.querySelector('.card-reveal');
    const close = card.querySelector('.close-reveal');
    let last;
    function setOpen(open) {
      reveal.hidden = !open;
      buttons.forEach(b => b.setAttribute('aria-expanded',String(open)));
      if (open) close.focus(); else if(last) last.focus();
    }
    buttons.forEach(b => b.addEventListener('click', () => {last=b;setOpen(true);}));
    close.addEventListener('click', () => setOpen(false));
    card.addEventListener('keydown', e => {if(e.key==='Escape' && !reveal.hidden){setOpen(false);e.stopPropagation();}});
  });
  document.addEventListener('keydown', e=>{if(e.key==='Escape'&&!panel.hidden){toggleMenu(false);menu.focus();}});
  const sections=[...document.querySelectorAll('main section[id]')];
  const links=[...document.querySelectorAll('nav a[href^="#"]')];
  function activeSection(){
    const pos=window.scrollY+(window.innerWidth<=992?100:60);
    let current=sections[0];
    for(const s of sections){if(s.getBoundingClientRect().top+window.scrollY<=pos)current=s;}
    if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-5)current=sections.at(-1);
    links.forEach(a=>{const active=a.hash==='#'+current.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  }
  window.addEventListener('scroll',activeSection,{passive:true});activeSection();
  if(window.Typed && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    new Typed('.typing', {
    strings: [
    "an Aspiring Software Developer",
    "a Java Full Stack Developer",
    "a Python Full Stack Developer",
    "an AI & ML Enthusiast",
    "a Problem Solver"
],
    loop: true,
    typeSpeed: 65,
    backSpeed: 38,
    backDelay: 2000,
    showCursor: true,
    cursorChar: '|'
});
  }
})();
// Scroll Reveal Animation

if (
    "IntersectionObserver" in window &&
    !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches
) {
    const elements = document.querySelectorAll(
        ".card, .flow-text, .page-title, .contact-row"
    );

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(
                        "scroll-visible"
                    );
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08 }
    );

    elements.forEach((element) => {
        element.classList.add("scroll-hidden");
        observer.observe(element);
    });
}