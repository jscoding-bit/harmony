// Simple view for Choir harmony bank: three tabs plus a "More options" button.
// Load it at the end of <body>: <script src="simple-view.js"></script>
(() => {
  if (document.getElementById('tabs')) return;
  const body = document.body;
  document.getElementById('suggest').closest('.band').classList.add('harmony');

  document.querySelector('#edit h2').textContent = 'Original song';

  const rules = {
    'body[data-tab="practise"]': ['#how', '#tools', '#edit', '#saveBox', '.harmony .in > :not(.hint)'],
    'body[data-tab="parts"]': ['#how', '#tools', '#bank .in > :not(#saveBox)', '#recBox', '#recIn'],
    'body[data-tab="help"]': ['#bank', '#transport', 'main > :not(#tools)'],
    'body:not(.more)': [
      '#kD', '#kU', '#kBest', '#reload', '#bank details:not(#saveBox)', '#transport span.row',
      '#transport label:has(#loop)', '#transport label:has(#count)',
      '#transport label:has(#click)', '#transport label:has(#sound)',
      '#recBox', '#edit .in > p:not(.hint):not(#midiMsg)', '#hum', '#hum + label',
      '#fHalf', '#fDbl', '#edit .row > label:has(+ #rest)', '#rest', '#pw',
      '#edit details', '.harmony .in > :not(.hint):not(#saveRow)'
    ]
  };
  const style = document.createElement('style');
  style.textContent = Object.entries(rules)
    .map(([when, list]) => list.map(s => when + ' ' + s).join(',') + '{display:none!important}')
    .join('\n') +
    '\n#tabs button[aria-pressed="true"]{background:#2358c5;border-color:#2358c5;color:#fff}' +
    '\n#moreBtn{margin-left:auto}' +
    '\n#steps{margin:16px 0 0;padding:0;list-style:none;display:flex;flex-wrap:wrap;flex-direction:column;gap:8px;font-size:1.15rem;font-weight:700}' +
    '\nbody[data-tab="help"] #steps{display:none}' +
    '\nbody[data-tab="parts"],body[data-tab="parts"] main{display:flex;flex-direction:column}' +
    '\nbody[data-tab="parts"] main>*{min-width:0}' +
    '\nbody[data-tab="parts"] #edit{order:-1}' +
    '\nbody[data-tab="parts"] #bank{order:1}';
  document.head.append(style);

  const nav = document.createElement('nav');
  nav.id = 'tabs';
  nav.className = 'band';
  nav.setAttribute('aria-label', 'Sections');
  const inner = document.createElement('div');
  inner.className = 'in';
  const row = document.createElement('div');
  row.className = 'row';
  inner.append(row);
  nav.append(inner);
  const names = { parts: 'Song to harmony', practise: 'Practise', help: 'Help' };
  const steps = {
    practise: ['Pick a song, or a built-in tune at the top.', 'Press Solo on your part, then Play.', 'Turn Solo off, press Mute, and sing it yourself.'],
    parts: ['Put the song in <a href="https://vocalremover.org/" target="_blank" rel="noopener">Vocal Remover</a>. Download the vocal file, not the music one.', 'Press Open a song or recording, choose the vocal file, then Turn into four parts.', 'Go to Practise and sing your part.'],
    help: []
  };
  const guide = document.createElement('ol');
  guide.id = 'steps';
  inner.append(guide);
  const show = tab => {
    body.dataset.tab = tab;
    guide.replaceChildren(...steps[tab].map((text, i) => {
      const li = document.createElement('li');
      li.innerHTML = `${i + 1}. ${text}`;
      return li;
    }));
    for (const b of row.children) b.setAttribute('aria-pressed', String(b.dataset.go === tab));
    window.dispatchEvent(new Event('resize'));
  };
  for (const [key, label] of Object.entries(names)) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.go = key;
    b.textContent = label;
    b.addEventListener('click', () => show(key));
    row.append(b);
  }
  document.querySelector('header').after(nav);

  const more = document.createElement('button');
  more.id = 'moreBtn';
  more.type = 'button';
  const setMore = on => {
    body.classList.toggle('more', on);
    more.textContent = on ? 'Fewer options' : 'More options';
    more.setAttribute('aria-expanded', String(on));
  };
  more.addEventListener('click', () => setMore(!body.classList.contains('more')));
  document.querySelector('#transport .in').append(more);

  // Links inside the page open the tab that holds their target.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="#tools"], a[href="#edit"]');
    if (a) show(a.getAttribute('href') === '#tools' ? 'help' : 'parts');
  });

  setMore(false);
  show('parts');
})();
