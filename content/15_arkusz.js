// Dział 15: Arkusz egzaminacyjny INF.03 – część HTML: budowa strony według opisu (bloki, tabela, lista, formularz, obraz, stopka) z gotowym CSS
// Strona 1 (hydraulik): składana blok po bloku; ⟦…⟧ obejmuje blok, który pisze uczeń w danym zadaniu.
var AR1_PARTS = {
  head: '  <meta charset="utf-8">\n  <title>Pogotowie hydrauliczne</title>\n  <link rel="stylesheet" href="styl.css">',
  baner: '  <header>\n    <h1>Złota Rura – pogotowie hydrauliczne</h1>\n  </header>',
  lewy: '  <section id="lewy">\n    <h2>Usługi</h2>\n    <ol>\n      <li>naprawa kranów</li>\n      <li>udrażnianie odpływów</li>\n      <li>montaż baterii</li>\n    </ol>\n    <img src="kran.png" alt="Kran">\n  </section>',
  srodek: '  <section id="srodkowy">\n    <h2>Cennik</h2>\n    <table>\n      <tr><th>Usługa</th><th>Cena</th></tr>\n      <tr><td>Wymiana kranu</td><td>80 zł</td></tr>\n      <tr><td>Udrożnienie</td><td>120 zł</td></tr>\n    </table>\n  </section>',
  prawy: '  <section id="prawy">\n    <h2>Zgłoszenie</h2>\n    <form action="zgloszenie.php" method="post">\n      <label for="imie">Imię</label> <input type="text" id="imie" name="imie"><br>\n      <label for="tel">Telefon</label> <input type="tel" id="tel" name="tel"><br>\n      <select name="usluga">\n        <option>naprawa</option>\n        <option>montaż</option>\n      </select>\n      <button type="submit">Wyślij</button>\n    </form>\n  </section>',
  stopka: '  <footer>\n    <p>Stronę wykonał: 00000000000</p>\n  </footer>',
};
var AR1_CSS = '* { font-family: Verdana, sans-serif; }\nheader { background-color: #1E5A8C; color: white; padding: 10px; text-align: center; }\nsection { float: left; height: 400px; padding: 10px; box-sizing: border-box; }\n#lewy { width: 25%; background-color: #DDEEFA; }\n#srodkowy { width: 45%; background-color: #F4F9FD; }\n#prawy { width: 30%; background-color: #DDEEFA; }\ntable { border-collapse: collapse; width: 100%; }\ntd, th { border: 1px solid #1E5A8C; padding: 5px; }\nimg { width: 100px; }\nfooter { clear: both; background-color: #1E5A8C; color: white; padding: 10px; text-align: center; }';
function AR1(target, skip) {
  const P = AR1_PARTS; const w = k => (target === k || (Array.isArray(target) && target.includes(k))) ? '⟦' + P[k] + '⟧' : P[k];
  const body = ['baner', 'lewy', 'srodek', 'prawy', 'stopka'].filter(k => !(skip || []).includes(k)).map(w).join('\n');
  return { 'index.html': `<!DOCTYPE html>\n<html lang="pl">\n<head>\n${w('head')}\n</head>\n<body>\n${body}\n</body>\n</html>`, 'styl.css': AR1_CSS, 'kran.png': IMG.kran };
}
// Strona 2 (ogrodnik): arkusz próbny z innym układem (baner, menu, lewy/prawy, stopka z odnośnikiem)
var AR2_PARTS = {
  head: '  <meta charset="utf-8">\n  <title>Ogród Kapi</title>\n  <link rel="stylesheet" href="styl2.css">',
  baner: '  <div id="baner">\n    <h1>Ogród Kapi – kalendarz siewu</h1>\n  </div>',
  menu: '  <div id="menu">\n    <a href="warzywa.html">Warzywa</a>\n    <a href="kwiaty.html">Kwiaty</a>\n    <a href="https://ogrod.example/porady" target="_blank">Porady</a>\n  </div>',
  lewy: '  <div id="lewy">\n    <h3>Czego potrzebujesz?</h3>\n    <ul>\n      <li>nasiona</li>\n      <li>konewka</li>\n      <li>motyka</li>\n    </ul>\n    <img src="pomidor.png" alt="Pomidor" title="Pomidor malinowy">\n  </div>',
  prawy: '  <div id="prawy">\n    <h3>Kiedy siać?</h3>\n    <table>\n      <tr><th>Roślina</th><th>Miesiąc</th><th>Głębokość</th></tr>\n      <tr><td>Rzodkiewka</td><td>kwiecień</td><td>1 cm</td></tr>\n      <tr><td>Fasola</td><td>maj</td><td>4 cm</td></tr>\n      <tr><td colspan="3">Źródło: kalendarz ogrodnika</td></tr>\n    </table>\n    <p>Zapisz się na poradnik:</p>\n    <form>\n      <input type="email" name="email" placeholder="e-mail" required>\n      <input type="checkbox" id="zgoda" name="zgoda"> <label for="zgoda">zgoda na kontakt</label>\n      <input type="submit" value="Zapisz">\n    </form>\n  </div>',
  stopka: '  <div id="stopka">\n    <p>Autor: 00000000000, <a href="mailto:kapi@ogrod.example">napisz do nas</a></p>\n  </div>',
};
var AR2_CSS = 'body { margin: 0; font-family: Georgia, serif; }\n#baner { background-color: #3E7B27; color: white; text-align: center; padding: 15px; }\n#menu { background-color: #85A947; padding: 10px; text-align: center; }\n#menu a { color: white; margin: 0 15px; }\n#lewy { float: left; width: 35%; height: 450px; background-color: #EFE3C2; padding: 10px; box-sizing: border-box; }\n#prawy { float: left; width: 65%; height: 450px; padding: 10px; box-sizing: border-box; }\n#stopka { clear: both; background-color: #3E7B27; color: white; padding: 10px; }\n#stopka a { color: #EFE3C2; }\nimg { width: 90%; }\ntable { border-collapse: collapse; }\nth, td { border: 1px dashed #3E7B27; padding: 6px; }';
function AR2(target) {
  const P = AR2_PARTS; const w = k => (target === k || (Array.isArray(target) && target.includes(k))) ? '⟦' + P[k] + '⟧' : P[k];
  const body = ['baner', 'menu', 'lewy', 'prawy', 'stopka'].map(w).join('\n');
  return { 'index.html': `<!DOCTYPE html>\n<html lang="pl">\n<head>\n${w('head')}\n</head>\n<body>\n${body}\n</body>\n</html>`, 'styl2.css': AR2_CSS, 'pomidor.png': IMG.pomidor };
}
var ARK_W = [1200];
CH({
  id: 'arkusz', icon: { neutral: '📝', hydraulik: '🧰', kartograf: '🗺️', ogrodnik: '🌱' },
  name: { neutral: T('Arkusz egzaminacyjny', 'The exam paper'), hydraulik: T('Zlecenie na egzamin', 'The exam job'), kartograf: T('Mapa egzaminacyjna', 'The exam map'), ogrodnik: T('Egzaminacyjna grządka', 'The exam garden bed') },
  topic: T('Część praktyczna INF.03 – witryna internetowa według opisu: dokument HTML5 z kodowaniem, tytułem i stylem, bloki (baner, lewy, środkowy/prawy, stopka), nagłówki, listy, tabela, obraz z alt, formularz, odnośniki, stopka z PESEL; czytanie treści zadania i zgodność z kryteriami', 'INF.03 practical part – a website from a description: blocks, headings, lists, table, image, form, links, footer; reading the task and the criteria'),
  ek: ['6.1', '1.1', '1.3', '1.5'],
  lessons: [
    LES('ar1', T('Strona blok po bloku', 'The page block by block'), {
      theory: T(`
<p>Część praktyczna egzaminu INF.03 trwa <b>150 minut</b>. Zwykle trzeba: utworzyć bazę i zapytania SQL, napisać <b>witrynę (HTML + CSS)</b> oraz skrypt PHP lub JavaScript. Ta lekcja ćwiczy część HTML – styl CSS dostajesz tu gotowy (jak w kursie CSS tej serii).</p>
<p>Typowy opis witryny:</p>
<ul><li>kodowanie UTF-8, język polski, tytuł karty z treści zadania, arkusz stylów podpięty z pliku,</li>
<li>bloki: <b>baner</b>, panele <b>lewy / środkowy / prawy</b>, <b>stopka</b> – jako <code>div</code> z id albo znaczniki semantyczne (header, section, footer) – <b>dokładnie tak, jak w treści</b>,</li>
<li>w blokach: nagłówki określonego stopnia (np. h1 w banerze, h2 w panelach), lista numerowana lub punktowana, tabela, obraz z alt, formularz, odnośniki,</li>
<li>w stopce: „Stronę wykonał:” i numer PESEL zdającego.</li></ul>
${TABLE(['Kryterium oceniane', 'O czym pamiętać'], [['struktura bloków', 'nazwy id/klas z treści, kolejność bloków, nic nie jest poza blokami'], ['nagłówki', 'dokładny stopień (h1/h2/h3) i treść, łącznie z wielkimi literami i interpunkcją'], ['lista', 'numerowana = <code>ol</code>, punktowana = <code>ul</code>'], ['obraz', 'nazwa pliku z rozszerzeniem, <code>alt</code> z treści'], ['tabela', 'liczba wierszy i kolumn, nagłówki <code>th</code>, scalenia'], ['formularz', 'typ pól, etykiety, przycisk z napisem'], ['odnośnik', '<code>href</code> i ewentualnie <code>target="_blank"</code>']])}
${TIP('Najpierw zbuduj szkielet wszystkich bloków (puste div/section), potem wypełniaj je po kolei i co chwilę odświeżaj stronę w przeglądarce.')}
${EXAM('Zrzuty ekranu i pliki zapisuje się w folderze nazwanym numerem PESEL. Pliki muszą mieć dokładnie nazwy z arkusza – „index.html” to nie to samo co „Index.HTML”.')}`,
      `<p>The INF.03 practical part takes <b>150 minutes</b>. Usually: an SQL database and queries, a <b>website (HTML + CSS)</b> and a PHP or JavaScript script. This lesson practises the HTML part – the CSS is given.</p>
<p>A typical site description:</p>
<ul><li>UTF-8, Polish language, the tab title from the task, the linked stylesheet,</li>
<li>blocks: <b>banner</b>, <b>left / middle / right</b> panels, <b>footer</b> – as <code>div</code> with ids or semantic tags – <b>exactly as described</b>,</li>
<li>inside: headings of a given level, an ordered or unordered list, a table, an image with alt, a form, links,</li>
<li>in the footer: “Stronę wykonał:” and the candidate’s PESEL number.</li></ul>
${TABLE(['Assessed', 'Remember'], [['block structure', 'ids/classes from the task, block order, nothing outside blocks'], ['headings', 'the exact level and text'], ['list', 'ordered = <code>ol</code>, unordered = <code>ul</code>'], ['image', 'file name with extension, <code>alt</code> from the task'], ['table', 'rows and columns, <code>th</code>, spans'], ['form', 'field types, labels, the button text'], ['link', '<code>href</code> and maybe <code>target="_blank"</code>']])}
${TIP('Build the skeleton of all blocks first, then fill them one by one, refreshing the browser often.')}
${EXAM('Screenshots and files are saved in a folder named with your PESEL. File names must match the paper exactly.')}`),
      tasks: [
        QZ(1, T('Ile minut trwa część praktyczna egzaminu INF.03?', 'How long is the INF.03 practical part?'), ['150', '60', '90', '240'], T('150 minut na całe zadanie (baza, strona, skrypt).', '150 minutes.')),
        QZ(1, T('Treść: „lista numerowana z trzema elementami”. Którego znacznika użyjesz?', '“An ordered list”. Which tag?'), ['<ol>', '<ul>', '<dl>', '<table>'], T('Numerowana – ol.', 'Ordered – ol.')),
        QZ(2, T('Treść: „blok lewy o identyfikatorze lewy”. Który zapis jest zgodny?', '“A left block with id lewy”. Which matches?'), ['<div id="lewy">', '<div class="lewy">', '<lewy>', '<div name="lewy">'], T('Identyfikator = id.', 'Identifier = id.')),
        QZ(2, T('Treść: „obraz kran.png z tekstem alternatywnym «Kran»”. Co jest błędem?', 'Which is wrong for “kran.png, alt «Kran»”?'), ['<img src="kran.jpg" alt="Kran">', '<img src="kran.png" alt="Kran">', '<img alt="Kran" src="kran.png">', '<img src="kran.png" alt="Kran" title="Kran">'], T('Zła nazwa rozszerzenia = brak punktu.', 'A wrong extension costs the point.')),
        QZ(2, T('Gdzie wpisuje się numer PESEL w witrynie egzaminacyjnej?', 'Where does the PESEL go on the exam site?'), [T('w stopce, po tekście „Stronę wykonał:”', 'in the footer after “Stronę wykonał:”'), T('w tytule karty', 'in the tab title'), T('w komentarzu HTML', 'in an HTML comment'), T('w nazwie pliku CSS', 'in the CSS file name')], T('Tak wymaga typowy arkusz.', 'As the papers require.')),
        CODE(1, T('Krok 1 – nagłówek dokumentu: kodowanie UTF-8, tytuł <code>Pogotowie hydrauliczne</code>, arkusz <code>styl.css</code>.', 'Step 1 – the head: UTF-8, title, styl.css.'), AR1('head'), { probes: ['head'], widths: ARK_W }),
        CODE(2, T('Krok 2 – baner: element <code>header</code> z nagłówkiem h1 <code>Złota Rura – pogotowie hydrauliczne</code>.', 'Step 2 – the banner: header with h1.'), AR1('baner'), { probes: ['tags', 'text:header', 'css:header{background-color}'], widths: ARK_W }),
        CODE(2, T('Krok 3 – blok lewy: <code>section</code> z id <code>lewy</code>, h2 <code>Usługi</code>, lista numerowana (<code>naprawa kranów</code>, <code>udrażnianie odpływów</code>, <code>montaż baterii</code>) i obraz <code>kran.png</code> z alt <code>Kran</code>.', 'Step 3 – the left block.'), AR1('lewy'), { probes: ['tags', 'text:#lewy', 'attr:#lewy img{src,alt}', 'layout:#lewy'], widths: ARK_W }),
        CODE(3, T('Krok 4 – blok środkowy: <code>section</code> z id <code>srodkowy</code>, h2 <code>Cennik</code> i tabela: wiersz nagłówkowy <code>Usługa</code> | <code>Cena</code>, potem <code>Wymiana kranu</code> | <code>80 zł</code> i <code>Udrożnienie</code> | <code>120 zł</code>.', 'Step 4 – the middle block with a table.'), AR1('srodek'), { probes: ['tags', 'text:#srodkowy', 'layout:#srodkowy'], widths: ARK_W }),
        CODE(3, T('Krok 5 – blok prawy: <code>section</code> z id <code>prawy</code>, h2 <code>Zgłoszenie</code> i formularz (action <code>zgloszenie.php</code>, method <code>post</code>): pole tekstowe <code>imie</code> z etykietą <code>Imię</code>, pole <code>tel</code> typu tel z etykietą <code>Telefon</code>, lista <code>usluga</code> z opcjami <code>naprawa</code> i <code>montaż</code> oraz przycisk <code>Wyślij</code>. Po polach – <code>&lt;br&gt;</code>.', 'Step 5 – the right block with a form.'), AR1('prawy'), { probes: ['tags', 'submit', 'layout:#prawy'], steps: [{ type: ['#imie', 'Ola'] }, { type: ['#tel', '600100200'] }, { select: ['select', 'montaż'] }, { click: 'button' }], widths: ARK_W }),
        CODE(1, T('Krok 6 – stopka: <code>footer</code> z akapitem <code>Stronę wykonał: 00000000000</code>.', 'Step 6 – the footer.'), AR1('stopka'), { probes: ['tags', 'text:footer', 'layout:footer'], widths: ARK_W }),
        OUT(1, T('Ile bloków <code>section</code> ma gotowa strona?', 'How many sections are there?'), AR1(), ['2', '4', '5'], T('lewy, srodkowy, prawy – 3.', 'Three.'), { read: 'count:section' }),
        OUT(2, T('Ile komórek <code>td</code> ma tabela cennika?', 'How many td cells?'), AR1(), ['6', '3', '2'], T('2 wiersze × 2 komórki = 4 (nagłówki to th).', '2 × 2 = 4.'), { read: 'count:td' }),
        OUT(2, T('Jakie dane wyśle formularz (kliknięcie „Wyślij” bez wpisywania)?', 'What will the form send?'), AR1(), ['imie=&tel=', 'usluga=naprawa', T('nic', 'nothing')], T('Puste pola też są wysyłane; select – pierwsza opcja.', 'Empty fields are sent too; select – the first option.'), { read: 'submit', steps: [{ click: 'button' }], map: s => s.replace(/^POST zgloszenie\.php\s*/, '').replace(/\n/g, '&').replace(/^\?/, '') }),
        FILL(1, T('Uzupełnij stopkę zgodnie z arkuszem.', 'Fill in the footer.'), { 'index.html': '<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="utf-8">\n  <title>Pogotowie</title>\n</head>\n<body>\n  <__{footer}__>\n    <p>Stronę wykonał: 00000000000</p>\n  </__{footer}__>\n</body>\n</html>' }, T('Element stopki to footer.', 'The footer element.'), { probes: ['tags'] }),
        BUG(2, T('Egzaminator nie przyznał punktu za listę numerowaną. Kliknij linię z błędem.', 'No point for the ordered list. Click the wrong line.'), { 'index.html': '<section id="lewy">\n  <h2>Usługi</h2>\n  <ol>\n    <li>naprawa kranów</li>\n  </ol>\n</section>' }, ['<ol>', '<ul>'], T('Numerowana – ol.', 'Ordered – ol.'), { static: true }),
        BUG(3, T('Panel prawy nie stoi obok środkowego, tylko spada niżej (CSS jest poprawny). Kliknij linię z błędem.', 'The right panel drops below. Click the wrong line.'), AR1(null), ['  <section id="prawy">', '  <section id="prawa">'], T('Id musi być dokładnie takie jak w CSS i treści: prawy.', 'The id must match: prawy.'), { probes: ['layout:section:nth-of-type(3)'], widths: ARK_W }),
      ],
    }),
    LES('ar2', T('Arkusz próbny', 'A mock paper'), {
      theory: T(`
<p>Arkusz próbny – <b>Ogród Kapi</b>. Pliki: <code>index.html</code> (piszesz), <code>styl2.css</code> i <code>pomidor.png</code> (gotowe).</p>
<ul><li>Tytuł karty: <code>Ogród Kapi</code>, kodowanie UTF-8, język polski, arkusz <code>styl2.css</code>.</li>
<li>Blok <b>baner</b> (<code>div id="baner"</code>): h1 <code>Ogród Kapi – kalendarz siewu</code>.</li>
<li>Blok <b>menu</b>: trzy odnośniki <code>Warzywa</code> → <code>warzywa.html</code>, <code>Kwiaty</code> → <code>kwiaty.html</code>, <code>Porady</code> → <code>https://ogrod.example/porady</code> w nowej karcie.</li>
<li>Blok <b>lewy</b>: h3 <code>Czego potrzebujesz?</code>, lista punktowana: nasiona, konewka, motyka; obraz <code>pomidor.png</code>, alt <code>Pomidor</code>, podpowiedź (title) <code>Pomidor malinowy</code>.</li>
<li>Blok <b>prawy</b>: h3 <code>Kiedy siać?</code>; tabela z nagłówkami Roślina | Miesiąc | Głębokość, dwoma wierszami (Rzodkiewka | kwiecień | 1 cm, Fasola | maj | 4 cm) i ostatnim wierszem scalonym z trzech komórek: <code>Źródło: kalendarz ogrodnika</code>; akapit <code>Zapisz się na poradnik:</code>; formularz: pole e-mail (wymagane, placeholder <code>e-mail</code>), pole wyboru <code>zgoda</code> z etykietą <code>zgoda na kontakt</code>, przycisk <code>Zapisz</code> (input submit).</li>
<li>Blok <b>stopka</b>: akapit <code>Autor: 00000000000, </code> i odnośnik <code>napisz do nas</code> → <code>mailto:kapi@ogrod.example</code>.</li></ul>
${SNIP(AR2()['index.html'], { lang: 'html', title: 'index.html – rozwiązanie wzorcowe (zajrzyj po zrobieniu zadań)', run: true, files: AR2() })}
${EXAM('Zanim oddasz pracę: przeczytaj treść jeszcze raz punkt po punkcie i odhacz każdy element – najczęściej punkty tracone są za literówki w treści nagłówków, złą nazwę pliku i zły stopień nagłówka.')}`,
      `<p>The mock paper – <b>Kapi’s garden</b>. Files: <code>index.html</code> (you write it), <code>styl2.css</code> and <code>pomidor.png</code> (given).</p>
<ul><li>Tab title <code>Ogród Kapi</code>, UTF-8, Polish, stylesheet <code>styl2.css</code>.</li>
<li><b>baner</b> block (<code>div id="baner"</code>): h1 <code>Ogród Kapi – kalendarz siewu</code>.</li>
<li><b>menu</b>: three links: <code>Warzywa</code> → <code>warzywa.html</code>, <code>Kwiaty</code> → <code>kwiaty.html</code>, <code>Porady</code> → <code>https://ogrod.example/porady</code> in a new tab.</li>
<li><b>lewy</b>: h3 <code>Czego potrzebujesz?</code>, a bulleted list: nasiona, konewka, motyka; image <code>pomidor.png</code>, alt <code>Pomidor</code>, title <code>Pomidor malinowy</code>.</li>
<li><b>prawy</b>: h3 <code>Kiedy siać?</code>; a table with headers Roślina | Miesiąc | Głębokość, two rows (Rzodkiewka | kwiecień | 1 cm, Fasola | maj | 4 cm) and a last row spanning three cells: <code>Źródło: kalendarz ogrodnika</code>; a paragraph <code>Zapisz się na poradnik:</code>; a form: a required e-mail field (placeholder <code>e-mail</code>), a checkbox <code>zgoda</code> labelled <code>zgoda na kontakt</code>, a button <code>Zapisz</code> (input submit).</li>
<li><b>stopka</b>: a paragraph <code>Autor: 00000000000, </code> and a link <code>napisz do nas</code> → <code>mailto:kapi@ogrod.example</code>.</li></ul>
${SNIP(AR2()['index.html'], { lang: 'html', title: 'index.html – model solution (look after the tasks)', run: true, files: AR2() })}
${EXAM('Before handing in: read the task again point by point – most points are lost on typos in headings, wrong file names and wrong heading levels.')}`),
      tasks: [
        CODE(1, T('Arkusz próbny, punkt 1: nagłówek dokumentu (tytuł <code>Ogród Kapi</code>, UTF-8, arkusz <code>styl2.css</code>).', 'Mock paper, point 1: the head.'), AR2('head'), { probes: ['head'], widths: ARK_W }),
        CODE(1, T('Punkt 2: blok <code>div</code> o id <code>baner</code> z h1 <code>Ogród Kapi – kalendarz siewu</code>.', 'Point 2: the banner.'), AR2('baner'), { probes: ['tags', 'text:#baner', 'layout:#baner'], widths: ARK_W }),
        CODE(2, T('Punkt 3: blok <code>menu</code> z trzema odnośnikami (Porady – w nowej karcie).', 'Point 3: the menu.'), AR2('menu'), { probes: ['attr:#menu a{href,target}', 'text:#menu'], widths: ARK_W }),
        CODE(2, T('Punkt 4: blok <code>lewy</code> – h3, lista punktowana i obraz z alt i title (zob. treść w teorii).', 'Point 4: the left block.'), AR2('lewy'), { probes: ['tags', 'text:#lewy', 'attr:#lewy img{src,alt,title}', 'layout:#lewy'], widths: ARK_W }),
        CODE(3, T('Punkt 5: blok <code>prawy</code> – h3, tabela z wierszem scalonym (colspan), akapit i formularz (zob. treść w teorii).', 'Point 5: the right block.'), AR2('prawy'), { probes: ['tags', 'text:#prawy', 'attr:#prawy input{type,name,placeholder,required,id}', 'attr:td{colspan}', 'layout:#prawy'], widths: ARK_W }),
        CODE(2, T('Punkt 6: blok <code>stopka</code> z autorem i odnośnikiem e-mail.', 'Point 6: the footer.'), AR2('stopka'), { probes: ['text:#stopka', 'attr:#stopka a{href}', 'layout:#stopka'], widths: ARK_W }),
        CODE(3, T('Całość: napisz od zera cały plik <code>index.html</code> arkusza próbnego (wszystkie punkty). Ma przejść walidację.', 'All at once: write the whole index.html. It must validate.'), { 'index.html': '⟦' + AR2()['index.html'] + '⟧', 'styl2.css': AR2_CSS, 'pomidor.png': IMG.pomidor }, { probes: ['head', 'tags', 'text', 'attr:a{href,target}', 'attr:img{src,alt,title}', 'attr:input{type,name,required}', 'layout:#prawy'], valid: true, widths: ARK_W }),
        OUT(1, T('Ile odnośników otworzy się w nowej karcie?', 'How many links open in a new tab?'), AR2(), ['0', '3', '2'], T('Tylko „Porady” ma target="_blank".', 'Only “Porady”.'), { read: 'count:a[target=_blank]' }),
        OUT(2, T('Ile kolumn zajmuje ostatni wiersz tabeli (colspan)?', 'How many columns does the last row span?'), AR2(), ['1', '2', '4'], T('colspan="3".', 'colspan="3".'), { read: 'js:document.querySelector("tr:last-child td").colSpan' }),
        OUT(3, T('Czy formularz da się wysłać bez wpisania e-maila? Strona sprawdza to metodą <code>form.checkValidity()</code> (true = tak, false = nie).', 'Can the form be sent with no e-mail? (form.checkValidity(): true = yes, false = no)'), AR2(), ['true', 'undefined', 'null'], T('Pole required blokuje wysyłkę – false.', 'required blocks sending – false.'), { read: 'js:String(document.querySelector("form").checkValidity())' }),
        QZ(2, T('Treść: „nagłówek trzeciego stopnia Kiedy siać?”. Co zapisać?', '“A third-level heading”. Which?'), ['<h3>Kiedy siać?</h3>', '<h1>Kiedy siać?</h1>', '<h3>kiedy siać</h3>', '<head>Kiedy siać?</head>'], T('Stopień i dokładna treść (z wielką literą i znakiem zapytania).', 'Exact level and text.')),
        QZ(3, T('Treść: „ostatni wiersz tabeli scala trzy komórki”. Który zapis?', '“The last row spans three cells”. Which?'), ['<tr><td colspan="3">…</td></tr>', '<tr><td rowspan="3">…</td></tr>', '<tr colspan="3"><td>…</td></tr>', '<td span="3">…</td>'], T('colspan w komórce.', 'colspan on the cell.')),
        FILL(2, T('Uzupełnij odnośnik otwierany w nowej karcie.', 'Fill in the new-tab link.'), '<a href="https://ogrod.example/porady" __{target}__="__{_blank}__">Porady</a>', T('target="_blank".', 'target="_blank".'), { probes: ['attr:a{target}'] }),
        BUG(2, T('Obraz nie wyświetla się. Kliknij linię z błędem.', 'The image does not show. Click the wrong line.'), { 'index.html': '<div id="lewy">\n  <img src="pomidor.png" alt="Pomidor" title="Pomidor malinowy">\n</div>', 'pomidor.png': IMG.pomidor }, ['<img src="pomidor.png" alt="Pomidor" title="Pomidor malinowy">', '<img src="pomidor.jpg" alt="Pomidor" title="Pomidor malinowy">'], T('Plik ma rozszerzenie .png.', 'The file is .png.'), { probes: ['layout:img', 'paths'] }),
      ],
    }),
  ],
});
