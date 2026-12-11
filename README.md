# KapiPasta - HTML

Kurs HTML5 z kapibarą Kapi: od pierwszego znacznika do całej witryny według arkusza egzaminacyjnego. Strony uczniów działają w przeglądarce, w prawdziwym silniku Chrome/Firefox/Edge. Obok kodu jest podgląd z kilkoma szerokościami ekranu, konsolą i walidatorem.

Materiał obejmuje **podstawy i rozszerzenie do egzaminu zawodowego INF.03** (tworzenie stron internetowych):
- ramki „Na egzaminie INF.03”,
- zadania w stylu arkuszy CKE,
- pytania do części pisemnej,
- arkusz próbny części praktycznej.

## Co jest w środku

- **15 działów, ponad 460 zadań**, na trzech poziomach trudności:
  1. Start: dokument HTML5, znaczniki, atrybuty, szkielet strony
  2. Tekst: nagłówki, akapity, formatowanie, encje
  3. Listy: punktowane, numerowane, zagnieżdżone, definicji
  4. Odnośniki: adresy, kotwice, nowa karta, mailto i tel
  5. Obrazy: `img`, `alt`, rozmiary, formaty plików, `figure`, mapy obrazu
  6. Tabele: nagłówki, scalanie komórek, `caption`, `thead`/`tbody`
  7. Formularze: pola, etykiety, przyciski, GET i POST
  8. Formularze w praktyce: typy pól HTML5, walidacja, `fieldset`, `datalist`
  9. Semantyka: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`
  10. Multimedia: `audio`, `video`, napisy, `iframe`
  11. Sekcja `head` i SEO: meta, viewport, ikona, Open Graph
  12. Dostępność: WCAG, `alt`, etykiety, ARIA, obsługa klawiaturą
  13. Walidacja i błędy: walidator W3C, przestarzałe znaczniki, kodowanie
  14. Witryna i publikacja: foldery, ścieżki względne, hosting, DNS, FTP, HTTPS
  15. Arkusz INF.03: strona blok po bloku i arkusz próbny
- **Typy zadań:**
  - quiz,
  - „co pokaże strona” (odpowiedź z prawdziwego uruchomienia),
  - uzupełnianie luk,
  - wskazywanie błędnej linii,
  - pisanie stron (w wielu plikach, także w folderach).

  Rozwiązanie jest sprawdzane przez uruchomienie strony i porównanie jej z wzorcem: struktury dokumentu, tekstu, atrybutów, stylów obliczonych, układu bloków (na kilku szerokościach), wysłanych formularzy, kliknięć w odnośniki i ścieżek do plików. Część zadań wymaga też, by kod przeszedł walidator.
- **KapiWeb** – uruchamianie stron w odizolowanej ramce (`iframe sandbox`):
  - pliki projektu (HTML, CSS, JS, obrazy) z folderami i ścieżkami względnymi,
  - konsola jak w Chrome, przechwytywanie formularzy i odnośników, nawigacja między podstronami,
  - podgląd na szerokości telefonu, tabletu i komputera,
  - walidator HTML (DOCTYPE, niezamknięte i źle zagnieżdżone znaczniki, powtórzone `id`, `alt`, przestarzałe znaczniki i atrybuty, `lang`, kodowanie).
- **Plac zabaw**: własna strona z plikami `index.html`, `style.css`, `script.js` i dowolnymi dodatkowymi.
- **Trzy przygody:** Hydraulik, Kartograf, Ogrodnik. Do tego:
  - postęp i odznaki,
  - panel nauczyciela z efektami kształcenia INF.03,
  - odblokowywanie działów,
  - plik postępu ucznia z weryfikacją rozwiązań.

## Uruchomienie

Aplikacja jest statyczna. Wystarczy dowolny serwer HTTP w katalogu repozytorium:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Jest też wersja w jednym pliku: `node tools/bundle.js` tworzy `dist/kapipasta-html.html`.

## Budowanie treści

Treść kursu leży w `content/*.js` (po polsku, z angielskim tłumaczeniem w `T('pl', 'en')`). Obrazy do zadań (SVG) są w `content/_obrazy.js`.

```bash
node tools/build.js            # buduje js/data/course.js (PL i EN)
node tools/build.js --check    # tylko sprawdza, nic nie zapisuje
node tools/build.js --only=10  # tylko wybrane działy
```

Build uruchamia każdy przykład i wzorcowe rozwiązanie w Chrome bez okna (Playwright, `tools/verify.py`). Odpowiedzi do zadań „co pokaże strona” wylicza z prawdziwego uruchomienia. Zgłasza błędy, gdy:
- coś nie działa albo wzorzec nie przechodzi walidatora,
- błędna opcja jest równa poprawnej,
- kod startowy już spełnia zadanie,
- wersja „z błędem” daje ten sam wynik co poprawna,
- dział ma mniej niż 30 zadań.

Wymagania buildu: Node.js 18+, Python 3 z pakietem `playwright` i przeglądarką Chromium (`python3 -m playwright install chromium`).

## Struktura

- `js/web/kweb.js` – KapiWeb: uruchamianie stron, sondy, walidator
- `js/webui.js` – widoki lekcji, zadań, podglądu i placu zabaw
- `js/config.js` – ustawienia aplikacji (kurs, przygody, efekty kształcenia)
- `content/` – treść kursu, `tools/` – build, weryfikacja i bundle

## Licencja

MIT – zobacz plik [LICENSE](LICENSE).
