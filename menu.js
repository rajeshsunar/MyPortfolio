// The menu button on small screens. On wide screens the links are always there and the button is hidden.
const nav = document.getElementById('nav'), button = document.getElementById('menu');
const isOpen = () => nav.classList.contains('open');
const show = open => { nav.classList.toggle('open', open); button.setAttribute('aria-expanded', open); button.textContent = open ? 'Close' : 'Menu'; };
button.onclick = () => show(!isOpen());
nav.addEventListener('click', e => { if (e.target.closest('a')) show(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { show(false); button.focus(); } });
addEventListener('pointerdown', e => { if (isOpen() && !e.target.closest('header')) show(false); });
document.querySelector('header').addEventListener('focusout', e => { if (isOpen() && e.relatedTarget && !e.relatedTarget.closest('header')) show(false); });
