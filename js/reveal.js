// fade things in as they scroll into view, staggered within a row
{
  const selector = [
    '.band h2', '.band .wrap > p', '.page-head .wrap', '.card', '.officer', '.group-title',
    '.contact-item', '.director', '.marquee', '.aitt-photo', '.timeline li',
    '.split > div', '.speakers', '.aitt-intro > div', '.btns'
  ].join(', ');
  const items = Array.from(document.querySelectorAll(selector)).filter(el => !el.closest('.hero'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    for (const el of items) {
      el.classList.add('is-visible');
    }
  } else {
    for (const el of items) {
      el.classList.add('reveal');
      // stagger siblings, capped so long rows don't drag
      let index = 0;
      let prev = el.previousElementSibling;
      while (prev) {
        if (items.includes(prev)) {
          index += 1;
        }
        prev = prev.previousElementSibling;
      }
      el.style.setProperty('--delay', Math.min(index, 6) * 90 + 'ms');
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    for (const el of items) {
      observer.observe(el);
    }
  }
}
