// Prototype interactions: map category filters + accessible point details.
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const pins = [...document.querySelectorAll('.map-pin')];
const tooltip = document.getElementById('mapTooltip');
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(b => b.classList.toggle('active', b === button));
  pins.forEach(pin => { pin.hidden = filter !== 'all' && pin.dataset.kind !== filter; });
  tooltip.textContent = filter === 'all' ? 'Select a map point to explore' : `Showing ${filter.replace('-', ' ')} points`;
}));
pins.forEach(pin => pin.addEventListener('click', () => {
  tooltip.textContent = `${pin.dataset.title} — ${pin.dataset.detail}`;
  pins.forEach(p => p.classList.toggle('selected', p === pin));
}));
// Optional Mapbox enhancement: add Mapbox GL JS and initialize only after a valid token is supplied.
// Keep the illustrated interactive map as a graceful fallback for local preview and Vev embeds.
