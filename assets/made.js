(() => {
  const views = [...document.querySelector('.made-views').children].filter(el => el.matches('img,.hero-image'));
  const pager = document.querySelector('.made-pager');
  const [previous, next] = pager.querySelectorAll('button');
  const number = n => String(n).padStart(2, '0');
  let index = 0;
  function show(step) {
    index = (index + step + views.length) % views.length;
    views.forEach((view, i) => view.setAttribute('aria-hidden', i !== index));
    pager.querySelector('span').textContent = number(index + 1) + ' / ' + number(views.length);
  }
  previous.addEventListener('click', () => show(-1));
  next.addEventListener('click', () => show(1));
  show(0);
  pager.hidden = false;
})();
