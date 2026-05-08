const installBtn = document.getElementById('installBtn');
const catalog = document.getElementById('catalog');
const preview = document.getElementById('preview');
const closePreview = document.getElementById('closePreview');
const previewHero = document.getElementById('previewHero');
const previewTitle = document.getElementById('previewTitle');
const previewMeta = document.getElementById('previewMeta');
const previewDescription = document.getElementById('previewDescription');
const previewGenres = document.getElementById('previewGenres');
const episodes = document.getElementById('episodes');
const topbar = document.getElementById('topbar');
const heroPlay = document.getElementById('heroPlay');
const heroInfo = document.getElementById('heroInfo');

let deferredPrompt = null;

const titles = [
  {
    id: 'cyber-akademia',
    title: 'Cyber Akademia',
    year: '2026',
    age: '16+',
    duration: '2 sezony',
    match: '98%',
    type: 'Serial',
    genres: ['Technologia', 'Dramat', 'Młodzieżowy'],
    description: 'Studenci informatyki budują aplikację PWA na zaliczenie, a ich projekt zamienia się w centrum cyfrowej rywalizacji.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    backdrop: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80',
    categories: ['popular', 'series', 'my-list']
  },
  {
    id: 'algorytm-nocy',
    title: 'Algorytm Nocy',
    year: '2025',
    age: '13+',
    duration: '1 godz. 48 min',
    match: '96%',
    type: 'Film',
    genres: ['Thriller', 'Sci-Fi'],
    description: 'Programista odkrywa, że aplikacja rekomendująca filmy przewiduje także przyszłe decyzje widzów.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    backdrop: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80',
    categories: ['popular', 'movies', 'top10']
  },
  {
    id: 'miasto-offline',
    title: 'Miasto Offline',
    year: '2024',
    age: '12+',
    duration: '8 odcinków',
    match: '94%',
    type: 'Serial',
    genres: ['Przygodowy', 'Tajemnica'],
    description: 'Po awarii internetu grupa znajomych próbuje uruchomić ukrytą sieć i odnaleźć zaginiony serwer miasta.',
    image: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=80',
    backdrop: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=80',
    categories: ['popular', 'series', 'continue']
  },
  {
    id: 'projekt-zaliczenie',
    title: 'Projekt: Zaliczenie',
    year: '2026',
    age: '7+',
    duration: '1 godz. 32 min',
    match: '92%',
    type: 'Film',
    genres: ['Komedia', 'Szkolny'],
    description: 'Klasa ma jeden weekend, żeby zrobić stronę jak prawdziwy serwis streamingowy i przekonać najbardziej wymagającego nauczyciela.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    backdrop: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1600&q=80',
    categories: ['movies', 'top10', 'my-list']
  },
  {
    id: 'czarny-ekran',
    title: 'Czarny Ekran',
    year: '2025',
    age: '16+',
    duration: '6 odcinków',
    match: '91%',
    type: 'Serial',
    genres: ['Antologia', 'Dramat'],
    description: 'Każdy odcinek pokazuje inną historię o technologii, uzależnieniu od ekranów i granicach wygody.',
    image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=900&q=80',
    backdrop: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=1600&q=80',
    categories: ['series', 'top10']
  },
  {
    id: 'premiera-247',
    title: 'Premiera 24/7',
    year: '2024',
    age: '13+',
    duration: '1 godz. 54 min',
    match: '90%',
    type: 'Film',
    genres: ['Dramat', 'Show-biznes'],
    description: 'Młody montażysta dostaje szansę przygotowania największej premiery sezonu, ale pliki znikają tuż przed startem.',
    image: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=900&q=80',
    backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=80',
    categories: ['popular', 'movies']
  },
  {
    id: 'terminal',
    title: 'Terminal',
    year: '2023',
    age: '16+',
    duration: '10 odcinków',
    match: '89%',
    type: 'Serial',
    genres: ['Kryminał', 'Technologia'],
    description: 'Zespół cyberbezpieczeństwa śledzi atak, który zaczyna się od jednego pozornie niewinnego polecenia w terminalu.',
    image: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=900&q=80',
    backdrop: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80',
    categories: ['series', 'continue', 'my-list']
  },
  {
    id: 'kod-miasta',
    title: 'Kod Miasta',
    year: '2026',
    age: '13+',
    duration: '1 godz. 41 min',
    match: '87%',
    type: 'Film',
    genres: ['Akcja', 'Przygodowy'],
    description: 'Kurierka znajduje zaszyfrowany pendrive, przez który całe miasto zaczyna ścigać się z czasem.',
    image: 'https://images.unsplash.com/photo-1517604931442-7d5a69f16a3e?auto=format&fit=crop&w=900&q=80',
    backdrop: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?auto=format&fit=crop&w=1600&q=80',
    categories: ['movies', 'top10']
  },
  {
    id: 'ostatni-login',
    title: 'Ostatni Login',
    year: '2024',
    age: '13+',
    duration: '5 odcinków',
    match: '86%',
    type: 'Serial',
    genres: ['Tajemnica', 'Dramat'],
    description: 'Po tajemniczym logowaniu do szkolnego systemu uczniowie odkrywają archiwum wiadomości sprzed lat.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
    backdrop: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=80',
    categories: ['series', 'popular']
  },
  {
    id: 'pixelowa-gra',
    title: 'Pixelowa Gra',
    year: '2025',
    age: '7+',
    duration: '1 godz. 25 min',
    match: '84%',
    type: 'Film',
    genres: ['Familijny', 'Przygodowy'],
    description: 'Dwójka rodzeństwa trafia do świata starej gry, gdzie każdy poziom wygląda jak zadanie z programowania.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80',
    backdrop: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&q=80',
    categories: ['movies', 'my-list']
  }
];

const rows = [
  { id: 'popular', title: 'Popularne teraz' },
  { id: 'series', title: 'Seriale warte obejrzenia' },
  { id: 'movies', title: 'Filmy na wieczór' },
  { id: 'top10', title: 'Top 10 w Polsce dzisiaj', ranked: true },
  { id: 'my-list', title: 'Moja lista' }
];

function getTitlesByCategory(category) {
  return titles.filter((item) => item.categories.includes(category));
}

function renderCatalog() {
  catalog.innerHTML = rows.map((row) => {
    const items = getTitlesByCategory(row.id);
    return `
      <section class="row" id="${row.id}">
        <div class="row-heading">
          <h2>${row.title}</h2>
          <button class="row-more" type="button">Zobacz wszystko</button>
        </div>
        <div class="rail">
          ${items.map((item, index) => renderCard(item, row.ranked ? index + 1 : null)).join('')}
        </div>
      </section>
    `;
  }).join('');
}

function renderCard(item, rank) {
  return `
    <article class="card ${rank ? 'ranked-card' : ''}" tabindex="0" data-id="${item.id}">
      ${rank ? `<span class="rank">${rank}</span>` : ''}
      <img src="${item.image}" alt="${item.title}" loading="lazy" />
      <div class="card-gradient"></div>
      <div class="card-body">
        <h3>${item.title}</h3>
        <p><span>${item.match} zgodności</span> • ${item.year} • ${item.type}</p>
        <div class="mini-actions">
          <button type="button" aria-label="Odtwórz ${item.title}">▶</button>
          <button type="button" aria-label="Dodaj ${item.title} do listy">＋</button>
          <button type="button" aria-label="Więcej o ${item.title}">⌄</button>
        </div>
      </div>
    </article>
  `;
}

function openPreview(id) {
  const item = titles.find((title) => title.id === id) || titles[0];
  previewHero.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,0.12), rgba(20,20,20,0.98)), url('${item.backdrop}')`;
  previewTitle.textContent = item.title;
  previewMeta.textContent = `${item.match} zgodności • ${item.year} • ${item.age} • ${item.duration}`;
  previewDescription.textContent = item.description;
  previewGenres.textContent = item.genres.join(', ');
  episodes.innerHTML = [1, 2, 3].map((number) => `
    <article class="episode">
      <span>${number}</span>
      <img src="${item.image}" alt="" />
      <div>
        <h3>Odcinek ${number}: ${number === 1 ? 'Start seansu' : number === 2 ? 'Nieoczekiwany zwrot' : 'Finał podglądu'}</h3>
        <p>${item.description}</p>
      </div>
    </article>
  `).join('');
  preview.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closePreviewPanel() {
  preview.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

function scrollToCatalog() {
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

catalog.addEventListener('click', (event) => {
  const card = event.target.closest('.card');
  if (card) openPreview(card.dataset.id);
});

catalog.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  const card = event.target.closest('.card');
  if (card) openPreview(card.dataset.id);
});

closePreview.addEventListener('click', closePreviewPanel);

preview.addEventListener('click', (event) => {
  if (event.target === preview) closePreviewPanel();
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closePreviewPanel();
});

window.addEventListener('scroll', () => {
  topbar.classList.toggle('is-scrolled', window.scrollY > 20);
});

heroPlay.addEventListener('click', () => openPreview('cyber-akademia'));
heroInfo.addEventListener('click', () => openPreview('cyber-akademia'));

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.style.display = 'inline-flex';
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const choiceResult = await deferredPrompt.userChoice;
  if (choiceResult.outcome === 'accepted') {
    console.log('Użytkownik zaakceptował instalację PWA');
  }
  deferredPrompt = null;
  installBtn.style.display = 'none';
});

window.addEventListener('appinstalled', () => {
  console.log('Aplikacja została zainstalowana');
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('service-worker.js');
      console.log('Service Worker zarejestrowany');
    } catch (error) {
      console.error('Błąd rejestracji Service Worker:', error);
    }
  });
}

renderCatalog();
