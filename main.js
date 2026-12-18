// Campus Keys
const WA = 'https://wa.me/237650304701?text=';
const wa = t => WA + encodeURIComponent(t);
const F = n => n.toLocaleString('en-GB').replace(/,/g, ',');

document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

// Example rooms. Rent is per month in FCFA; advance is in months.
const ROOMS = [
  { code: 'MK-04', q: 'Molyko', type: 'Self-contained', rent: 35000, adv: 6, walk: 6, has: ['Own toilet', 'Prepaid meter', 'Tiled', 'Fenced'] },
  { code: 'MK-11', q: 'Molyko', type: 'Studio', rent: 55000, adv: 6, walk: 4, has: ['Kitchen corner', 'Water tank', 'Prepaid meter'] },
  { code: 'MK-15', q: 'Molyko', type: 'Room', rent: 18000, adv: 12, walk: 8, has: ['Shared toilet', 'Fenced', 'Water inside'] },
  { code: 'BD-02', q: 'Bonduma', type: 'Self-contained', rent: 30000, adv: 6, walk: 12, has: ['Own toilet', 'Quiet street', 'Prepaid meter'] },
  { code: 'BD-07', q: 'Bonduma', type: 'Room and parlour', rent: 60000, adv: 6, walk: 14, has: ['Own toilet', 'Parlour', 'Balcony'] },
  { code: 'MG-03', q: 'Malingo', type: 'Self-contained', rent: 25000, adv: 12, walk: 10, has: ['Own toilet', 'Water inside', 'Fenced'] },
  { code: 'BK-01', q: 'Bokwai', type: 'Room', rent: 15000, adv: 12, walk: 18, has: ['Shared toilet', 'Big yard'] },
  { code: 'CP-05', q: 'Checkpoint', type: 'Studio', rent: 45000, adv: 6, walk: 20, has: ['Kitchen corner', 'Tiled', 'Prepaid meter'] },
  { code: 'GS-02', q: 'Great Soppo', type: 'Room and parlour', rent: 50000, adv: 6, walk: 30, has: ['Mountain view', 'Own toilet', 'Parlour'] },
  { code: 'SS-01', q: 'Small Soppo', type: 'Self-contained', rent: 32000, adv: 6, walk: 25, has: ['Own toilet', 'Quiet', 'Water inside'] },
  { code: 'M17-3', q: 'Mile 17', type: 'Self-contained', rent: 28000, adv: 6, walk: 15, has: ['Own toilet', 'Near the taxis'] },
];


// Drawn floor plans, one per room type (rooms are drawn, not photographed, until we have our own photos)
const W = 'stroke="#16181d" stroke-width="7" fill="none" stroke-linejoin="round"';
const T = 'stroke="#16181d" stroke-width="2.5" fill="none"';
const bed = (x, y, w = 70, h = 105) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#ff6a2b" opacity=".9"/><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="22" rx="5" fill="#f5f3ee"/>`;
const door = (x, y) => `<path d="M${x} ${y} h46" stroke="#fff" stroke-width="9"/><path d="M${x} ${y} v-46 M${x} ${y - 46} A46 46 0 0 1 ${x + 46} ${y}" ${T} stroke-dasharray="4 4"/>`;
const win = (x, y, w) => `<path d="M${x} ${y} h${w}" stroke="#fff" stroke-width="9"/><path d="M${x} ${y - 3} h${w} M${x} ${y + 3} h${w}" ${T}/>`;
const wc = (x, y) => `<rect x="${x}" y="${y}" width="22" height="16" rx="3" ${T}/><ellipse cx="${x + 11}" cy="${y + 32}" rx="13" ry="16" ${T}/>`;
const shower = (x, y) => `<rect x="${x}" y="${y}" width="44" height="44" ${T}/><path d="M${x} ${y} l44 44 M${x + 44} ${y} l-44 44" ${T} opacity=".5"/>`;
const label = (x, y, t) => `<text x="${x}" y="${y}" font-family="DM Sans, sans-serif" font-size="15" fill="rgba(22,24,29,.6)">${t}</text>`;
const PLANS = {
  'Room': `<rect x="70" y="40" width="260" height="220" ${W}/>${win(150, 40, 90)}${door(250, 260)}${bed(88, 58)}<rect x="250" y="62" width="60" height="34" rx="3" ${T}/>${label(178, 160, 'your room')}${label(178, 181, 'toilet shared')}`,
  'Self-contained': `<rect x="50" y="40" width="300" height="220" ${W}/><path d="M250 40 v110 h100" ${W}/>${win(110, 40, 90)}${door(170, 260)}${bed(68, 58)}${wc(262, 58)}${shower(300, 98)}${label(268, 175, 'own toilet')}`,
  'Studio': `<rect x="40" y="40" width="320" height="220" ${W}/><path d="M260 40 v105 h100" ${W}/>${win(110, 40, 90)}${door(285, 260)}${bed(58, 58)}${wc(272, 58)}${shower(308, 96)}<rect x="52" y="208" width="110" height="40" ${T}/><circle cx="80" cy="228" r="9" ${T}/><circle cx="108" cy="228" r="9" ${T}/>${label(178, 236, 'kitchen corner')}`,
  'Room and parlour': `<rect x="30" y="40" width="340" height="220" ${W}/><path d="M175 40 v120 M175 210 v50 M285 40 v90 h85" ${W}/>${win(70, 40, 70)}${door(220, 260)}${bed(46, 58)}${wc(298, 52)}<rect x="196" y="160" width="140" height="40" rx="8" ${T}/>${label(212, 236, 'parlour')}${label(56, 236, 'bedroom')}`,
};
const planSvg = type => `<svg viewBox="0 0 400 300" class="card__plan" aria-hidden="true">${PLANS[type]}</svg>`;

const grid = document.querySelector('[data-grid]');
const showing = document.querySelector('[data-showing]');
const none = document.querySelector('[data-none]');
const clear = document.querySelector('[data-clear]');
const title = document.querySelector('[data-rooms-title]');
const pins = [...document.querySelectorAll('.pin')];
let quarter = null, max = 0;

// Pins: name plus how many rooms are free there
pins.forEach((p, i) => {
  const n = ROOMS.filter(r => r.q === p.dataset.q).length;
  p.innerHTML = `${p.dataset.q}<span class="pin__n">${n}</span>`;
  p.style.setProperty('--i', i);
  p.setAttribute('aria-label', `${p.dataset.q}: ${n} rooms`);
  if (!n) p.classList.add('is-empty');
  p.addEventListener('click', () => {
    quarter = quarter === p.dataset.q ? null : p.dataset.q;
    render(true);
  });
});
document.querySelector('[data-total]').textContent = ROOMS.length;

document.querySelectorAll('[data-max]').forEach(c => c.addEventListener('click', () => {
  max = +c.dataset.max;
  document.querySelectorAll('[data-max]').forEach(x => x.classList.toggle('is-on', x === c));
  render(false);
}));
clear.addEventListener('click', () => { quarter = null; render(false); });

function card(r) {
  const el = document.createElement('article');
  el.className = 'card';
  el.innerHTML = `
    <div class="card__pic">${planSvg(r.type)}<span class="card__code">${r.code}</span><span class="card__planlabel">plan, not to scale</span></div>
    <div class="card__body">
      <p class="card__where"><span>${r.q}</span><span><svg class="ic"><use href="#i-walk"/></svg>${r.walk} min to UB</span></p>
      <h3 class="card__type">${r.type}</h3>
      <p class="card__rent">${F(r.rent)} F <small>a month</small></p>
      <p class="card__terms">${r.adv} months advance · 1 month caution</p>
      <ul class="card__has">${r.has.map(h => `<li>${h}</li>`).join('')}</ul>
      <a class="btn" target="_blank" rel="noopener" href="${wa(`Hello Campus Keys, is room ${r.code} (${r.type}, ${r.q}, ${F(r.rent)} F) still free? When can I see it?`)}"><svg class="ic"><use href="#i-chat"/></svg>Still free?</a>
    </div>`;
  return el;
}

function render(scroll) {
  const list = ROOMS.filter(r => (!quarter || r.q === quarter) && (!max || r.rent <= max));
  grid.replaceChildren(...list.map(card));
  pins.forEach(p => p.classList.toggle('is-on', p.dataset.q === quarter));
  title.textContent = quarter ? `Rooms in ${quarter}` : 'All rooms';
  const n = list.length;
  showing.textContent = `${n} ${n === 1 ? 'room' : 'rooms'} free${quarter ? ' in ' + quarter : ' across Buea'}${max ? ', up to ' + F(max) + ' F' : ''}.`;
  clear.hidden = !quarter;
  none.hidden = n > 0;
  if (scroll) document.querySelector('#rooms').scrollIntoView({ behavior: 'smooth' });
}
render(false);

// On a phone the map scrolls sideways: start it with Molyko and UB in view
const map = document.querySelector('[data-map]');
if (map.scrollWidth > map.clientWidth) map.scrollLeft = (map.scrollWidth - map.clientWidth) * 0.32;
