/* ===== KapiPasta - HTML: ustawienia aplikacji (reszta kodu jest wspólna dla kursów stron WWW) ===== */
window.APPCFG = {
  app: 'kapihtml', ls: 'kapihtml-v1', lst: 'kapihtml-teacher-v1', pfx: 'KAPIHTML1', short: 'HTML',
  courses: {
    html: { name: 'HTML5', ide: 'pma', ext: 'html', logo: 'HTML', fw: 'HTML5 · VS Code · Chrome', main: 'index.html', lang: 'html', clet: 'H', bar: ['🌐 Live Server: 127.0.0.1:5500', '📁 kapi-www'] },
  },
  themes: ['hydraulik', 'kartograf', 'ogrodnik'],
  thico: { hydraulik: '🔧', kartograf: '🗺️', ogrodnik: '🌻' },
  dir: 'C:\\Users\\Kapi\\Documents\\kapi-www',
  // ikona: pomarańczowa tarcza HTML5 z kapibarą
  logo: '<svg viewBox="0 0 100 100" width="22" height="22" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="20" fill="#1f2937"/><path d="M22 14h56l-5 58-23 8-23-8z" fill="#e44d26"/><path d="M50 20v54l18-6 4-48z" fill="#f16529"/><path d="M35 30h30l-1 8H44l1 8h18l-2 16-11 4-11-4-1-8h8l1 4 3 1 4-1 1-6H38z" fill="#fff"/><ellipse cx="72" cy="78" rx="16" ry="11" fill="#8d6e63"/><circle cx="82" cy="73" r="7" fill="#a1887f"/><circle cx="84" cy="71" r="1.4" fill="#1f2937"/><ellipse cx="88.5" cy="74.5" rx="1.6" ry="1.2" fill="#5d4037"/></svg>',
  // efekty kształcenia INF.03.3 Projektowanie stron internetowych (panel nauczyciela)
  ek: [
    ['1', { pl: 'posługuje się hipertekstowymi językami znaczników', en: 'uses hypertext markup languages' }, true],
    ['1.1', { pl: 'stosuje standardy HTML i strukturę dokumentu', en: 'follows HTML standards and document structure' }],
    ['1.2', { pl: 'stosuje nagłówki, akapity, formatowanie tekstu i listy', en: 'uses headings, paragraphs, text formatting and lists' }],
    ['1.3', { pl: 'tworzy tabele', en: 'creates tables' }],
    ['1.4', { pl: 'wstawia obrazy i odnośniki', en: 'inserts images and links' }],
    ['1.5', { pl: 'tworzy formularze', en: 'creates forms' }],
    ['1.6', { pl: 'stosuje znaczniki semantyczne HTML5', en: 'uses HTML5 semantic elements' }],
    ['5', { pl: 'stosuje multimedia na stronach internetowych', en: 'uses multimedia on web pages' }, true],
    ['5.1', { pl: 'osadza dźwięk i wideo', en: 'embeds audio and video' }],
    ['5.2', { pl: 'osadza ramki i zawartość zewnętrzną', en: 'embeds frames and external content' }],
    ['6', { pl: 'wykonuje strony internetowe zgodnie z projektem', en: 'builds web pages according to a design' }, true],
    ['6.1', { pl: 'stosuje układ sekcji strony', en: 'uses the page section layout' }],
    ['6.2', { pl: 'stosuje zasady dostępności (WCAG)', en: 'applies accessibility rules (WCAG)' }],
    ['7', { pl: 'testuje, waliduje i optymalizuje strony', en: 'tests, validates and optimises pages' }, true],
    ['7.1', { pl: 'waliduje kod HTML', en: 'validates HTML code' }],
    ['7.2', { pl: 'dba o pozycjonowanie (znaczniki meta, nagłówki)', en: 'takes care of SEO (meta tags, headings)' }],
    ['8', { pl: 'publikuje strony i aplikacje internetowe', en: 'publishes web pages and applications' }, true],
    ['8.1', { pl: 'przygotowuje strukturę plików i ścieżki do publikacji', en: 'prepares file structure and paths for publishing' }],
  ],
};
