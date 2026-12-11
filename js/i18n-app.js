/* ===== KapiPasta - HTML: teksty tej aplikacji (przygody, wstęp, wskazówki) ===== */
Object.assign(WORDS, {
  hydraulik: { pl: { ch: 'Instalacja', les: 'Zlecenie', lv: ['Uszczelka', 'Pomocnik hydraulika', 'Monter rur', 'Hydraulik', 'Instalator', 'Mistrz złączek', 'Spec od pionów', 'Kierownik budowy', 'Główny inżynier', 'Złota Rura HTML'] },
               en: { ch: 'Installation', les: 'Job', lv: ['Washer', 'Plumber’s helper', 'Pipe fitter', 'Plumber', 'Installer', 'Master of joints', 'Riser specialist', 'Site manager', 'Chief engineer', 'Golden Pipe of HTML'] } },
  kartograf: { pl: { ch: 'Atlas', les: 'Mapa', lv: ['Ołówek', 'Uczeń kreślarza', 'Kreślarz', 'Topograf', 'Geodeta', 'Kartograf', 'Odkrywca lądów', 'Twórca atlasów', 'Główny kartograf', 'Władca Map HTML'] },
               en: { ch: 'Atlas', les: 'Map', lv: ['Pencil', 'Draughtsman’s apprentice', 'Draughtsman', 'Topographer', 'Surveyor', 'Cartographer', 'Land explorer', 'Atlas maker', 'Chief cartographer', 'Lord of HTML Maps'] } },
  ogrodnik: { pl: { ch: 'Ogród', les: 'Grządka', lv: ['Nasionko', 'Kiełek', 'Sadzonka', 'Pomocnik ogrodnika', 'Ogrodnik', 'Szkółkarz', 'Architekt zieleni', 'Botanik', 'Główny ogrodnik', 'Złota Konewka HTML'] },
              en: { ch: 'Garden', les: 'Bed', lv: ['Seed', 'Sprout', 'Seedling', 'Gardener’s helper', 'Gardener', 'Nursery grower', 'Landscape architect', 'Botanist', 'Head gardener', 'Golden Watering Can of HTML'] } },
});
Object.assign(UI.pl, {
  appShort: 'HTML', tagline: 'HTML z kapibarą Kapi – od pierwszego znacznika do egzaminu INF.03',
  intro: 'Jestem Kapi <i class=cpy></i> i nauczę Cię <b>HTML</b>: od pierwszego znacznika, przez teksty, listy, odnośniki, obrazy, tabele i formularze, po semantykę HTML5, multimedia, dostępność i walidację – wszystko pod egzamin <b>INF.03</b>. Twoje strony działają w prawdziwej przeglądarce.',
  th_hydraulik: 'Hydraulik', th_hydraulikd: 'Firma „Złota Rura” – zlecenia, instalacje, cenniki i formularze zgłoszeń awarii',
  th_kartograf: 'Kartograf', th_kartografd: 'Pracownia map Kapi – atlasy, legendy, szlaki i opisy krain',
  th_ogrodnik: 'Ogrodnik', th_ogrodnikd: 'Ogród Kapi – grządki, kalendarz siewu, katalog roślin i porady',
  badCode: 'To nie jest poprawny plik postępu KapiPasta - HTML albo został zmieniony.',
  sandboxD: 'Własne strony HTML (z CSS i JavaScriptem)',
  tips: ['Każdy dokument zaczynaj od &lt;!DOCTYPE html&gt;.', 'Element &lt;img&gt; zawsze potrzebuje atrybutu alt.', 'Nagłówki h1–h6 układaj po kolei, bez przeskakiwania poziomów.', 'Atrybut id musi być unikalny na stronie.', 'Pole formularza potrzebuje name, żeby jego wartość została wysłana.', 'Znaczniki zamykaj w odwrotnej kolejności niż otwierasz.', 'Sprawdzaj stronę walidatorem.', 'Tabela: wiersze &lt;tr&gt;, komórki &lt;td&gt;, nagłówki &lt;th&gt;.', 'Do wyróżnienia znaczenia używaj &lt;strong&gt; i &lt;em&gt;.', 'Odnośnik do sekcji strony: href="#id".'],
});
Object.assign(UI.en, {
  appShort: 'HTML', tagline: 'HTML with Kapi the capybara – from the first tag to the INF.03 exam',
  intro: 'I am Kapi <i class=cpy></i> and I will teach you <b>HTML</b>: from the first tag through text, lists, links, images, tables and forms to HTML5 semantics, multimedia, accessibility and validation – all for the <b>INF.03</b> exam. Your pages run in a real browser.',
  th_hydraulik: 'Plumber', th_hydraulikd: 'The “Golden Pipe” company – jobs, installations, price lists and repair request forms',
  th_kartograf: 'Cartographer', th_kartografd: 'Kapi’s map studio – atlases, legends, trails and descriptions of lands',
  th_ogrodnik: 'Gardener', th_ogrodnikd: 'Kapi’s garden – beds, a sowing calendar, a plant catalogue and tips',
  badCode: 'This is not a valid KapiPasta - HTML progress file or it has been changed.',
  sandboxD: 'Your own HTML pages (with CSS and JavaScript)',
  tips: ['Start every document with &lt;!DOCTYPE html&gt;.', 'An &lt;img&gt; always needs an alt attribute.', 'Use headings h1–h6 in order, without skipping levels.', 'An id must be unique on the page.', 'A form field needs a name to be sent.', 'Close tags in reverse order of opening.', 'Check your page with the validator.', 'Tables: rows &lt;tr&gt;, cells &lt;td&gt;, headers &lt;th&gt;.', 'Use &lt;strong&gt; and &lt;em&gt; to stress meaning.', 'A link to a page section: href="#id".'],
});
