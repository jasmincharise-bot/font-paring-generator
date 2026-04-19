// ── Data ──────────────────────────────────────────────────────────────────────

const VIBES = [
  { id: 'all',     label: 'All' },
  { id: 'elegant', label: 'Elegant' },
  { id: 'classic', label: 'Classic' },
  { id: 'modern',  label: 'Modern'  },
  { id: 'playful', label: 'Playful' },
  { id: 'bold',    label: 'Bold'    },
  { id: 'minimal', label: 'Minimal' },
  { id: 'tech',    label: 'Tech'    },
  { id: 'warm',    label: 'Warm'    },
];

const PAIRINGS = [
  // ── Elegant ──────────────────────────────────────────────────────────────
  {
    id: 1,
    heading: { name: 'Playfair Display', weight: 700, stack: 'serif' },
    body:    { name: 'Source Sans 3',    weight: 400, stack: 'sans-serif' },
    vibes: ['elegant', 'classic'],
    tagline: 'Timeless Editorial',
    h: 'The Art of Great Design',
    b: 'Typography shapes perception. The right pairing speaks before a single word is read — it sets the tone for everything that follows.',
  },
  {
    id: 2,
    heading: { name: 'Cormorant Garamond', weight: 700, stack: 'serif' },
    body:    { name: 'Raleway',           weight: 400, stack: 'sans-serif' },
    vibes: ['elegant'],
    tagline: 'Luxury & Refinement',
    h: 'Crafted with Intention',
    b: 'Every detail matters in the pursuit of excellence. Let your typography reflect the quality and care embedded in your vision.',
  },
  {
    id: 3,
    heading: { name: 'Cinzel',            weight: 700, stack: 'serif' },
    body:    { name: 'Quattrocento Sans', weight: 400, stack: 'sans-serif' },
    vibes: ['elegant'],
    tagline: 'Classical Authority',
    h: 'A Foundation of Trust',
    b: 'Inspired by Roman inscriptions, Cinzel commands attention. Quattrocento Sans provides a clear, comfortable reading experience.',
  },
  {
    id: 4,
    heading: { name: 'Libre Baskerville', weight: 700, stack: 'serif' },
    body:    { name: 'Lato',              weight: 400, stack: 'sans-serif' },
    vibes: ['elegant', 'classic'],
    tagline: 'Professional & Polished',
    h: 'Excellence in Every Word',
    b: 'A reliable, distinguished pairing suited for reports, editorial content, and corporate communications that need gravitas.',
  },

  // ── Classic ───────────────────────────────────────────────────────────────
  {
    id: 5,
    heading: { name: 'Merriweather', weight: 700, stack: 'serif' },
    body:    { name: 'Open Sans',    weight: 400, stack: 'sans-serif' },
    vibes: ['classic'],
    tagline: 'Editorial Workhorse',
    h: 'Stories Worth Telling',
    b: 'Merriweather was designed to be pleasant to read on screens, paired here with the universally legible Open Sans.',
  },
  {
    id: 6,
    heading: { name: 'EB Garamond', weight: 700, stack: 'serif' },
    body:    { name: 'Lato',        weight: 400, stack: 'sans-serif' },
    vibes: ['classic'],
    tagline: 'Literary Heritage',
    h: 'Words That Endure',
    b: 'EB Garamond carries centuries of typographic tradition, beautifully complemented by the clean, humanist lines of Lato.',
  },
  {
    id: 7,
    heading: { name: 'Lora',   weight: 700, stack: 'serif' },
    body:    { name: 'Nunito', weight: 400, stack: 'sans-serif' },
    vibes: ['classic', 'warm'],
    tagline: 'Warmly Traditional',
    h: 'Home is Where the Story Is',
    b: "Lora's calligraphic roots meet Nunito's rounded friendliness — perfect for blogs, personal narratives, and cozy reads.",
  },
  {
    id: 8,
    heading: { name: 'Vollkorn', weight: 700, stack: 'serif' },
    body:    { name: 'PT Sans',  weight: 400, stack: 'sans-serif' },
    vibes: ['classic'],
    tagline: 'Robust & Readable',
    h: 'The Written Word',
    b: 'Vollkorn is described as the bread-and-butter of typefaces — solid and dependable. PT Sans makes for a harmonious counterpart.',
  },

  // ── Modern ────────────────────────────────────────────────────────────────
  {
    id: 9,
    heading: { name: 'DM Serif Display', weight: 400, stack: 'serif' },
    body:    { name: 'DM Sans',          weight: 400, stack: 'sans-serif' },
    vibes: ['modern'],
    tagline: 'Contemporary Contrast',
    h: 'Designed for Today',
    b: 'The DM family brings a refined contemporary feel — high-contrast display type paired with a clean, approachable geometric sans.',
  },
  {
    id: 10,
    heading: { name: 'Space Grotesk', weight: 700, stack: 'sans-serif' },
    body:    { name: 'Inter',         weight: 400, stack: 'sans-serif' },
    vibes: ['modern', 'tech'],
    tagline: 'Startup Energy',
    h: 'Build the Future',
    b: 'Space Grotesk brings personality to the reliable Inter — a combination favored by modern startups and ambitious tech products.',
  },
  {
    id: 11,
    heading: { name: 'Montserrat', weight: 700, stack: 'sans-serif' },
    body:    { name: 'Nunito',     weight: 400, stack: 'sans-serif' },
    vibes: ['modern', 'playful'],
    tagline: 'Friendly & Modern',
    h: 'Ideas Worth Sharing',
    b: "Montserrat's geometric clarity pairs beautifully with Nunito's warm roundness for an approachable yet polished modern feel.",
  },
  {
    id: 12,
    heading: { name: 'Josefin Sans', weight: 700, stack: 'sans-serif' },
    body:    { name: 'Josefin Slab', weight: 400, stack: 'serif' },
    vibes: ['modern', 'minimal'],
    tagline: 'Geometric Cohesion',
    h: 'Pure and Simple',
    b: 'The Josefin family creates a unified typographic system — geometric sans for headings, matching slab serif for body copy.',
  },

  // ── Playful ───────────────────────────────────────────────────────────────
  {
    id: 13,
    heading: { name: 'Pacifico', weight: 400, stack: 'cursive' },
    body:    { name: 'Nunito',   weight: 400, stack: 'sans-serif' },
    vibes: ['playful'],
    tagline: 'Fun & Carefree',
    h: 'Life is Good',
    b: "Pacifico's retro surf vibes bring pure joy to any design. Paired with Nunito, it's casual, welcoming, and full of personality.",
  },
  {
    id: 14,
    heading: { name: 'Fredoka One', weight: 400, stack: 'sans-serif' },
    body:    { name: 'Poppins',     weight: 400, stack: 'sans-serif' },
    vibes: ['playful'],
    tagline: 'Bubbly & Energetic',
    h: "Let's Play!",
    b: 'Fredoka One is rounded, playful, and full of energy. Poppins keeps the body text clean and highly readable for any context.',
  },
  {
    id: 15,
    heading: { name: 'Baloo 2',    weight: 700, stack: 'sans-serif' },
    body:    { name: 'Quicksand',  weight: 400, stack: 'sans-serif' },
    vibes: ['playful', 'warm'],
    tagline: 'Cheerful & Inviting',
    h: 'Welcome to the Good Stuff',
    b: "Baloo 2's expressive spirit and Quicksand's gentle geometric softness combine for a warm, cheerful, inviting composition.",
  },
  {
    id: 16,
    heading: { name: 'Comfortaa',   weight: 700, stack: 'sans-serif' },
    body:    { name: 'Nunito Sans', weight: 400, stack: 'sans-serif' },
    vibes: ['playful'],
    tagline: 'Soft & Rounded',
    h: 'Comfort First',
    b: "Comfortaa's geometric rounded design and Nunito Sans create a calming, approachable visual experience that feels like a warm hug.",
  },

  // ── Bold ──────────────────────────────────────────────────────────────────
  {
    id: 17,
    heading: { name: 'Anton',  weight: 400, stack: 'sans-serif' },
    body:    { name: 'Roboto', weight: 400, stack: 'sans-serif' },
    vibes: ['bold'],
    tagline: 'High Impact',
    h: 'MAKE IT BOLD',
    b: "Anton's condensed black letterforms command undeniable attention. Roboto provides the perfect neutral counterpart for body copy.",
  },
  {
    id: 18,
    heading: { name: 'Oswald',    weight: 700, stack: 'sans-serif' },
    body:    { name: 'Open Sans', weight: 400, stack: 'sans-serif' },
    vibes: ['bold', 'modern'],
    tagline: 'Strong & Clear',
    h: 'Stand Your Ground',
    b: "Oswald's condensed proportions create powerful, commanding headings. Open Sans ensures the body text remains highly readable.",
  },
  {
    id: 19,
    heading: { name: 'Bebas Neue', weight: 400, stack: 'sans-serif' },
    body:    { name: 'Raleway',    weight: 400, stack: 'sans-serif' },
    vibes: ['bold'],
    tagline: 'Dramatic & Stylish',
    h: 'MAKE A STATEMENT',
    b: "Bebas Neue is pure display power — condensed, bold, and confident. Raleway's elegant geometric forms gracefully temper the drama.",
  },

  // ── Minimal ───────────────────────────────────────────────────────────────
  {
    id: 20,
    heading: { name: 'Inter', weight: 700, stack: 'sans-serif' },
    body:    { name: 'Inter', weight: 300, stack: 'sans-serif' },
    vibes: ['minimal', 'modern'],
    tagline: 'Weight Contrast',
    h: 'Less is More',
    b: 'Using a single typeface across contrasting weights creates elegant, purposeful cohesion. Inter excels from thin to black.',
  },
  {
    id: 21,
    heading: { name: 'Work Sans', weight: 800, stack: 'sans-serif' },
    body:    { name: 'Work Sans', weight: 400, stack: 'sans-serif' },
    vibes: ['minimal'],
    tagline: 'Mono-Family Precision',
    h: 'Focus on Content',
    b: 'Work Sans was designed to work at both display and text sizes, making it perfectly suited for a single-family typographic system.',
  },
  {
    id: 22,
    heading: { name: 'Karla', weight: 700, stack: 'sans-serif' },
    body:    { name: 'Karla', weight: 400, stack: 'sans-serif' },
    vibes: ['minimal'],
    tagline: 'Clean Functionality',
    h: 'Simply Beautiful',
    b: "Karla's grotesque forms are clean and functional. Two weights of the same family creates quiet, purposeful, restrained contrast.",
  },

  // ── Tech ──────────────────────────────────────────────────────────────────
  {
    id: 23,
    heading: { name: 'Space Mono',    weight: 700, stack: 'monospace' },
    body:    { name: 'Space Grotesk', weight: 400, stack: 'sans-serif' },
    vibes: ['tech'],
    tagline: 'Developer Aesthetic',
    h: 'console.log("Hello")',
    b: 'Space Mono brings a code-native monospace feel to headings. Space Grotesk bridges the gap to comfortable, readable prose.',
  },
  {
    id: 24,
    heading: { name: 'JetBrains Mono', weight: 700, stack: 'monospace' },
    body:    { name: 'Inter',          weight: 400, stack: 'sans-serif' },
    vibes: ['tech'],
    tagline: 'Dev Tools Feel',
    h: 'git commit -m "ship it"',
    b: "JetBrains Mono was crafted for developers. Paired with Inter's screen optimization, it's ideal for technical docs and dev tools.",
  },
  {
    id: 25,
    heading: { name: 'Fira Code',  weight: 700, stack: 'monospace' },
    body:    { name: 'Fira Sans',  weight: 400, stack: 'sans-serif' },
    vibes: ['tech'],
    tagline: 'The Fira System',
    h: 'const magic = true',
    b: 'The Fira family creates a cohesive system for technical content. Code-style headings with a matching humanist sans for prose.',
  },

  // ── Warm ──────────────────────────────────────────────────────────────────
  {
    id: 26,
    heading: { name: 'Bitter',     weight: 700, stack: 'serif' },
    body:    { name: 'Open Sans',  weight: 400, stack: 'sans-serif' },
    vibes: ['warm', 'classic'],
    tagline: 'Hearty & Reliable',
    h: 'Good Things Take Time',
    b: "Bitter's sturdy slab personality brings genuine warmth to any layout. Open Sans provides a clear, inviting reading experience.",
  },
  {
    id: 27,
    heading: { name: 'Crimson Pro',  weight: 700, stack: 'serif' },
    body:    { name: 'Nunito Sans',  weight: 400, stack: 'sans-serif' },
    vibes: ['warm', 'elegant'],
    tagline: 'Warm Sophistication',
    h: 'Elegance with Heart',
    b: "Crimson Pro's warm antiquarian character pairs beautifully with Nunito Sans for content that's learned yet deeply approachable.",
  },
];

// ── Icons ─────────────────────────────────────────────────────────────────────

const ICON_MOON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const ICON_SUN  = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const ICON_COPY = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
const ICON_CHECK= `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

// ── Font loading ──────────────────────────────────────────────────────────────

function loadGoogleFonts(pairings) {
  const map = {};
  pairings.forEach(({ heading, body }) => {
    [heading, body].forEach(({ name, weight }) => {
      if (!map[name]) map[name] = new Set();
      map[name].add(weight);
    });
  });

  const parts = Object.entries(map).map(([name, weights]) => {
    const sorted = [...weights].sort((a, b) => a - b).join(';');
    return `family=${name.replace(/ /g, '+')}:wght@${sorted}`;
  });

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?${parts.join('&')}&display=swap`;
  document.head.appendChild(link);
}

// ── State ─────────────────────────────────────────────────────────────────────

let activeVibe  = 'all';
let customText  = '';
let orderedList = [...PAIRINGS];

// ── DOM refs ──────────────────────────────────────────────────────────────────

const $grid       = document.getElementById('pairingsGrid');
const $filters    = document.getElementById('filtersContainer');
const $count      = document.getElementById('resultsCount');
const $input      = document.getElementById('customText');
const $themeBtn   = document.getElementById('themeToggle');
const $shuffleBtn = document.getElementById('shuffleBtn');
const $toast      = document.getElementById('toast');

// ── Helpers ───────────────────────────────────────────────────────────────────

function weightLabel(w) {
  return { 300: 'Light 300', 400: 'Regular 400', 500: 'Medium 500',
           600: 'SemiBold 600', 700: 'Bold 700', 800: 'ExtraBold 800', 900: 'Black 900' }[w] || `${w}`;
}

function visiblePairings() {
  return activeVibe === 'all'
    ? orderedList
    : orderedList.filter(p => p.vibes.includes(activeVibe));
}

function vibeCount(id) {
  return id === 'all' ? PAIRINGS.length : PAIRINGS.filter(p => p.vibes.includes(id)).length;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let toastTimer;
function showToast(msg) {
  $toast.textContent = msg;
  $toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $toast.classList.remove('show'), 2400);
}

function buildCSSSnippet(p) {
  const hUrl = `https://fonts.googleapis.com/css2?family=${p.heading.name.replace(/ /g, '+')}:wght@${p.heading.weight}&family=${p.body.name.replace(/ /g, '+')}:wght@${p.body.weight}&display=swap`;
  return `/* ${p.heading.name} + ${p.body.name} — ${p.tagline} */
@import url('${hUrl}');

.heading {
  font-family: '${p.heading.name}', ${p.heading.stack};
  font-weight: ${p.heading.weight};
}

.body-text {
  font-family: '${p.body.name}', ${p.body.stack};
  font-weight: ${p.body.weight};
}`;
}

// ── Render ────────────────────────────────────────────────────────────────────

function renderFilters() {
  $filters.innerHTML = '';
  VIBES.forEach(({ id, label }) => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn' + (id === activeVibe ? ' active' : '');
    btn.dataset.vibe = id;
    btn.innerHTML = `${label} <span class="pill-count">${vibeCount(id)}</span>`;
    btn.addEventListener('click', () => {
      activeVibe = id;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.vibe === id));
      renderGrid();
    });
    $filters.appendChild(btn);
  });
}

function createCard(pairing, idx) {
  const hText = customText || pairing.h;
  const bText = customText || pairing.b;

  const card = document.createElement('article');
  card.className = 'card';
  card.dataset.id = pairing.id;
  card.style.animationDelay = `${Math.min(idx * 45, 500)}ms`;

  const tags = pairing.vibes.map(v =>
    `<span class="vibe-tag ${v}">${v.charAt(0).toUpperCase() + v.slice(1)}</span>`
  ).join('');

  card.innerHTML = `
    <div class="card-preview">
      <div class="preview-h" style="font-family:'${pairing.heading.name}',${pairing.heading.stack};font-weight:${pairing.heading.weight};">${hText}</div>
      <div class="preview-b" style="font-family:'${pairing.body.name}',${pairing.body.stack};font-weight:${pairing.body.weight};">${bText}</div>
    </div>
    <div class="card-info">
      <div class="font-row">
        <div class="font-col">
          <div class="font-role">Heading</div>
          <div class="font-name" title="${pairing.heading.name}">${pairing.heading.name}</div>
          <div class="font-meta">${weightLabel(pairing.heading.weight)}</div>
        </div>
        <div class="font-plus">+</div>
        <div class="font-col">
          <div class="font-role">Body</div>
          <div class="font-name" title="${pairing.body.name}">${pairing.body.name}</div>
          <div class="font-meta">${weightLabel(pairing.body.weight)}</div>
        </div>
      </div>
      <div class="card-footer">
        <div class="vibe-tags">${tags}</div>
        <button class="copy-btn" title="Copy CSS snippet">${ICON_COPY} Copy CSS</button>
      </div>
    </div>`;

  card.querySelector('.copy-btn').addEventListener('click', function() {
    navigator.clipboard.writeText(buildCSSSnippet(pairing)).then(() => {
      this.innerHTML = `${ICON_CHECK} Copied!`;
      this.classList.add('copied');
      showToast(`Copied CSS for ${pairing.heading.name} + ${pairing.body.name}`);
      setTimeout(() => {
        this.innerHTML = `${ICON_COPY} Copy CSS`;
        this.classList.remove('copied');
      }, 2000);
    });
  });

  return card;
}

function renderGrid() {
  const list = visiblePairings();
  $count.textContent = `${list.length} pairing${list.length !== 1 ? 's' : ''}`;

  $grid.innerHTML = '';

  if (list.length === 0) {
    $grid.innerHTML = `<div class="empty"><strong>No pairings found</strong>Try a different vibe filter.</div>`;
    return;
  }

  const frag = document.createDocumentFragment();
  list.forEach((p, i) => frag.appendChild(createCard(p, i)));
  $grid.appendChild(frag);
}

function updatePreviews() {
  document.querySelectorAll('.card').forEach(card => {
    const id = parseInt(card.dataset.id, 10);
    const p  = PAIRINGS.find(x => x.id === id);
    if (!p) return;
    card.querySelector('.preview-h').textContent = customText || p.h;
    card.querySelector('.preview-b').textContent = customText || p.b;
  });
}

// ── Events ────────────────────────────────────────────────────────────────────

$input.addEventListener('input', e => {
  customText = e.target.value.trim();
  updatePreviews();
});

$themeBtn.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme === 'dark';
  document.documentElement.dataset.theme = dark ? 'light' : 'dark';
  $themeBtn.innerHTML = dark ? ICON_MOON : ICON_SUN;
});

$shuffleBtn.addEventListener('click', () => {
  orderedList = shuffle(PAIRINGS);
  renderGrid();
});

// ── Init ──────────────────────────────────────────────────────────────────────

loadGoogleFonts(PAIRINGS);
$themeBtn.innerHTML = ICON_MOON;
renderFilters();
renderGrid();
