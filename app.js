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

const img = 'https://image.tmdb.org/t/p/w780';
const bg = 'https://image.tmdb.org/t/p/original';

const titles = [
  {
    id: 'stranger-things',
    title: 'Stranger Things',
    year: '2016',
    age: '16+',
    duration: '4 sezony',
    match: '98%',
    type: 'Serial',
    cast: 'Millie Bobby Brown, Finn Wolfhard, David Harbour',
    genres: ['Sci-Fi', 'Horror', 'Dramat'],
    description: 'W małym miasteczku znika chłopiec, a jego przyjaciele odkrywają tajne eksperymenty, równoległy wymiar i dziewczynkę o niezwykłych mocach.',
    image: `${img}/49WJfeN0moxb9IPfGn8AIqMGskD.jpg`,
    backdrop: `${bg}/56v2KjBlU4XaOv9rVYEQypROD7P.jpg`,
    categories: ['popular', 'series', 'top10', 'my-list']
  },
  {
    id: 'wednesday',
    title: 'Wednesday',
    year: '2022',
    age: '13+',
    duration: '1 sezon',
    match: '97%',
    type: 'Serial',
    cast: 'Jenna Ortega, Emma Myers, Catherine Zeta-Jones',
    genres: ['Fantasy', 'Komedia kryminalna', 'Tajemnica'],
    description: 'Wednesday Addams trafia do Akademii Nevermore, gdzie próbuje opanować swoje moce i rozwiązać serię mrocznych zagadek.',
    image: `${img}/9PFonBhy4cQy7Jz20NpMygczOkv.jpg`,
    backdrop: `${bg}/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg`,
    categories: ['popular', 'series', 'continue']
  },
  {
    id: 'the-witcher',
    title: 'The Witcher',
    year: '2019',
    age: '18+',
    duration: '3 sezony',
    match: '95%',
    type: 'Serial',
    cast: 'Henry Cavill, Anya Chalotra, Freya Allan',
    genres: ['Fantasy', 'Akcja', 'Przygodowy'],
    description: 'Geralt z Rivii, łowca potworów, przemierza brutalny Kontynent, gdzie ludzie często okazują się groźniejsi od bestii.',
    image: `${img}/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg`,
    backdrop: `${bg}/foGkPxpw9h8zln81j63mix5B7m8.jpg`,
    categories: ['popular', 'series', 'my-list']
  },
  {
    id: 'squid-game',
    title: 'Squid Game',
    year: '2021',
    age: '18+',
    duration: '1 sezon',
    match: '96%',
    type: 'Serial',
    cast: 'Lee Jung-jae, Park Hae-soo, Jung Ho-yeon',
    genres: ['Thriller', 'Dramat', 'Survival'],
    description: 'Setki zadłużonych uczestników biorą udział w dziecięcych grach, których stawką są ogromne pieniądze i życie.',
    image: `${img}/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg`,
    backdrop: `${bg}/34OGjFEbHj0E3lE2w0iTUVq0CBz.jpg`,
    categories: ['popular', 'series', 'top10', 'continue']
  },
  {
    id: 'dark',
    title: 'Dark',
    year: '2017',
    age: '16+',
    duration: '3 sezony',
    match: '94%',
    type: 'Serial',
    cast: 'Louis Hofmann, Lisa Vicari, Maja Schone',
    genres: ['Sci-Fi', 'Tajemnica', 'Dramat'],
    description: 'Zaginięcie dziecka w niemieckim miasteczku ujawnia sieć rodzinnych sekretów, podróży w czasie i konsekwencji dawnych decyzji.',
    image: `${img}/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg`,
    backdrop: `${bg}/75HgaphatW0PDI3XIHQWZUpbhn6.jpg`,
    categories: ['series', 'top10', 'my-list']
  },
  {
    id: 'money-heist',
    title: 'Dom z papieru',
    year: '2017',
    age: '16+',
    duration: '5 części',
    match: '93%',
    type: 'Serial',
    cast: 'Ursula Corbero, Alvaro Morte, Itziar Ituno',
    genres: ['Kryminał', 'Akcja', 'Thriller'],
    description: 'Profesor zbiera grupę przestępców, aby przeprowadzić skok na hiszpańską mennicę i rozegrać psychologiczną partię z policją.',
    image: `${img}/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg`,
    backdrop: `${bg}/xGexTKCJDkl12dTW4YCBDXWb1AD.jpg`,
    categories: ['series', 'top10']
  },
  {
    id: 'breaking-bad',
    title: 'Breaking Bad',
    year: '2008',
    age: '18+',
    duration: '5 sezonów',
    match: '99%',
    type: 'Serial',
    cast: 'Bryan Cranston, Aaron Paul, Anna Gunn',
    genres: ['Dramat', 'Kryminał', 'Thriller'],
    description: 'Nauczyciel chemii po diagnozie choroby zaczyna produkować narkotyki, wchodząc coraz głębiej w przestępczy świat.',
    image: `${img}/ggFHVNu6YYI5L9pCfOacjizRGt.jpg`,
    backdrop: `${bg}/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg`,
    categories: ['popular', 'series', 'my-list']
  },
  {
    id: 'inception',
    title: 'Incepcja',
    year: '2010',
    age: '13+',
    duration: '2 godz. 28 min',
    match: '97%',
    type: 'Film',
    cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page',
    genres: ['Sci-Fi', 'Akcja', 'Thriller'],
    description: 'Złodziej, który włamuje się do snów, dostaje szansę oczyszczenia swojej kartoteki, jeśli zaszczepi pewną ideę w cudzym umyśle.',
    image: `${img}/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg`,
    backdrop: `${bg}/s3TBrRGB1iav7gFOCNx3H31MoES.jpg`,
    categories: ['movies', 'top10']
  },
  {
    id: 'interstellar',
    title: 'Interstellar',
    year: '2014',
    age: '13+',
    duration: '2 godz. 49 min',
    match: '98%',
    type: 'Film',
    cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain',
    genres: ['Sci-Fi', 'Dramat', 'Przygodowy'],
    description: 'Grupa astronautów wyrusza przez tunel czasoprzestrzenny, aby znaleźć nowy dom dla ludzkości.',
    image: `${img}/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg`,
    backdrop: `${bg}/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg`,
    categories: ['movies', 'top10', 'my-list']
  },
  {
    id: 'the-irishman',
    title: 'Irlandczyk',
    year: '2019',
    age: '16+',
    duration: '3 godz. 29 min',
    match: '91%',
    type: 'Film',
    cast: 'Robert De Niro, Al Pacino, Joe Pesci',
    genres: ['Kryminał', 'Dramat', 'Gangsterski'],
    description: 'Frank Sheeran wspomina swoje życie jako kierowca, zabójca i człowiek powiązany z jedną z największych tajemnic amerykańskiej mafii.',
    image: `${img}/mbm8k3GFhXS0ROd9AD1gqYbIFbM.jpg`,
    backdrop: `${bg}/leq8SlWQm6wz6Otn2CdfvHTYq4s.jpg`,
    categories: ['movies', 'my-list']
  },
  {
    id: 'bird-box',
    title: 'Nie otwieraj oczu',
    year: '2018',
    age: '16+',
    duration: '2 godz. 4 min',
    match: '89%',
    type: 'Film',
    cast: 'Sandra Bullock, Trevante Rhodes, John Malkovich',
    genres: ['Thriller', 'Horror', 'Sci-Fi'],
    description: 'Kobieta i dwoje dzieci próbują przetrwać w świecie, w którym spojrzenie na tajemniczą siłę prowadzi do śmierci.',
    image: `${img}/rGfGfgL2pEPCfhIvqHXieXFn7gp.jpg`,
    backdrop: `${bg}/z6KLDE72SxE1A8JcJTmmnWArOvR.jpg`,
    categories: ['movies', 'continue']
  },
  {
    id: 'the-crown',
    title: 'The Crown',
    year: '2016',
    age: '16+',
    duration: '6 sezonów',
    match: '92%',
    type: 'Serial',
    cast: 'Claire Foy, Olivia Colman, Imelda Staunton',
    genres: ['Dramat historyczny', 'Biograficzny'],
    description: 'Historia panowania Elżbiety II pokazana przez prywatne dramaty rodziny królewskiej i polityczne napięcia kolejnych dekad.',
    image: `${img}/1M876KPjulVwppEpldhdc8V4o68.jpg`,
    backdrop: `${bg}/uNyEVSPeAtJgUBehuQJ8WEFwatN.jpg`,
    categories: ['series', 'my-list']
  }
];

const rows = [
  { id: 'popular', title: 'Popularne w Netflix' },
  { id: 'series', title: 'Seriale' },
  { id: 'movies', title: 'Filmy' },
  { id: 'top10', title: 'Top 10 w Polsce dzisiaj', ranked: true },
  { id: 'continue', title: 'Kontynuuj oglądanie' },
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
  document.querySelector('.preview-body aside p').innerHTML = `<strong>Obsada:</strong> ${item.cast}`;
  episodes.innerHTML = [1, 2, 3].map((number) => `
    <article class="episode">
      <span>${number}</span>
      <img src="${item.image}" alt="" />
      <div>
        <h3>${item.type === 'Serial' ? `Odcinek ${number}` : `Scena ${number}`}: ${number === 1 ? 'Początek historii' : number === 2 ? 'Najważniejszy zwrot' : 'Kulminacja'}</h3>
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

heroPlay.addEventListener('click', () => openPreview('stranger-things'));
heroInfo.addEventListener('click', () => openPreview('stranger-things'));

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.style.display = 'inline-flex';
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) {
    alert('Aby zainstalować aplikację, otwórz stronę w Chrome lub Edge przez localhost i kliknij ikonę instalacji w pasku adresu.');
    return;
  }
  deferredPrompt.prompt();
  const choiceResult = await deferredPrompt.userChoice;
  if (choiceResult.outcome === 'accepted') {
    console.log('Użytkownik zaakceptował instalację PWA');
  }
  deferredPrompt = null;
  installBtn.textContent = 'Zainstalowano';
  installBtn.disabled = true;
});

window.addEventListener('appinstalled', () => {
  console.log('Aplikacja została zainstalowana');
  installBtn.textContent = 'Zainstalowano';
  installBtn.disabled = true;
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
