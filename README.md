# NetStudy PWA

Edukacyjny projekt aplikacji typu Netflix w formie PWA. Możesz go wykorzystać jako przykład do pracy zaliczeniowej lub ćwiczeń.

## Pliki

- `index.html` — strona główna
- `styles.css` — styl aplikacji w klimacie Netflix
- `app.js` — logika instalacji PWA i renderowania katalogu
- `manifest.json` — konfiguracja Progressive Web App
- `service-worker.js` — cache offline

## Jak uruchomić lokalnie

1. Otwórz katalog w przeglądarce albo uruchom prosty serwer:
   - `python -m http.server 8080`
   - lub `npx http-server .`
2. Wejdź na `http://localhost:8080`

> PWA wymaga serwera, żeby `service-worker` działał poprawnie.

## GitHub i Vercel

1. Zainicjuj repozytorium Git:
   ```bash
   git init
   git add .
   git commit -m "Initial PWA Netflix-like project"
   ```
2. Stwórz repozytorium na GitHubie i podłącz zdalne repo:
   ```bash
   git remote add origin https://github.com/<twoj-uzytkownik>/<repozytorium>.git
   git push -u origin main
   ```
3. Deployment na Vercel:
   - Zaloguj się do Vercel.
   - Wybierz `New Project` -> `Import Git Repository`.
   - Wskaż repozytorium GitHub.
   - Ustaw framework jako `Other` lub `Static Site`.
   - W polu `Build Command` zostaw puste.
   - `Output Directory` ustaw na `/`.

## Uwagi

- Projekt jest przygotowany wyłącznie do celów edukacyjnych.
- Możesz rozszerzyć go o rzeczywiste dane, animacje, filtrację lub komponenty React.
