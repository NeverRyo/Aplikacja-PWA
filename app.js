const installBtn = document.getElementById('installBtn');
let deferredPrompt = null;

const shows = [
  {
    title: 'Stranger Code',
    year: '2024',
    type: 'Serial Sci-Fi',
    image: 'https://images.unsplash.com/photo-1517604931442-7d5a69f16a3e?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Black Mirror: Reboot',
    year: '2025',
    type: 'Antologia',
    image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Hakowanie Global',
    year: '2023',
    type: 'Thriller',
    image: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Kino w sieci',
    year: '2024',
    type: 'Film akcji',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Premiera 24/7',
    year: '2024',
    type: 'Dramat',
    image: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=800&q=80'
  }
];

function renderCatalog() {
  const cards = document.getElementById('cards');
  cards.innerHTML = shows.map(show => `
    <article class="card">
      <img src="${show.image}" alt="${show.title}" loading="lazy" />
      <div class="card-body">
        <h3 class="card-title">${show.title}</h3>
        <p class="card-meta">${show.type} • ${show.year}</p>
      </div>
    </article>
  `).join('');
}

function scrollToCatalog() {
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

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
