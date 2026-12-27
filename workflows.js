function calendarDate(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function renderCalendar(root) {
  const key = 'colift-roadmap';
  const today = new Date();
  let month = new Date(today.getFullYear(), today.getMonth(), 1);
  const states = ['Planning', 'Building', 'Live', 'Concluded'];
  const sample = [
    ['Homepage headline', 'Website', 2, 8, 'Concluded'],
    ['Launch email sequence', 'Outbound', 5, 13, 'Live'],
    ['Product demo placement', 'Website', 10, 19, 'Building'],
    ['Landing page proof points', 'Website', 15, 24, 'Planning'],
    ['Search intent refresh', 'SEO', 20, 28, 'Planning'],
  ].map(([title, track, start, end, status], index) => ({
    id: 'sample-' + index, title, track, status,
    start: calendarDate(new Date(today.getFullYear(), today.getMonth(), start)),
    end: calendarDate(new Date(today.getFullYear(), today.getMonth(), end)),
  }));
  const entries = readBoardData(key, sample);
  let selected;
  let filter = '';
  root.innerHTML = `<section class="flow-surface roadmap">
    <header class="flow-toolbar"><h2>Growth roadmap</h2><button class="flow-primary" data-add>＋ Schedule work</button></header>
    <div class="roadmap-controls">
      <div class="month-controls"><button data-prev aria-label="Previous month">‹</button><strong data-month></strong><button data-next aria-label="Next month">›</button></div>
      <button data-today>Today</button>
      <label class="status-filter"><span class="sr-only">Filter by status</span><select data-filter><option value="">All statuses</option>${states.map(state => `<option>${state}</option>`).join('')}</select></label>
    </div>
    <div class="roadmap-key">${states.map((state, index) => `<span><i class="phase-${index}"></i>${state}</span>`).join('')}</div>
    <div class="roadmap-scroll" tabindex="0" aria-label="Scrollable monthly roadmap"><div class="roadmap-grid"></div></div>
    <p class="flow-notice" role="status"></p>
    <form class="roadmap-form" hidden>
      <h3></h3>
      <label>Title<input name="title" maxlength="90" required></label>
      <label>Track<input name="track" maxlength="35" required></label>
      <label>Start<input name="start" type="date" required></label>
      <label>End<input name="end" type="date" required></label>
      <label>Status<select name="status">${states.map(state => `<option>${state}</option>`).join('')}</select></label>
      <div><button class="flow-primary">Save schedule</button> <button type="button" data-cancel>Cancel</button></div>
    </form>
  </section>`;
  const form = root.querySelector('form');
  const notice = root.querySelector('.flow-notice');
  const grid = root.querySelector('.roadmap-grid');

  function draw() {
    const year = month.getFullYear();
    const index = month.getMonth();
    const days = new Date(year, index + 1, 0).getDate();
    const first = calendarDate(month);
    const last = calendarDate(new Date(year, index, days));
    const visible = entries.filter(entry => entry.start <= last && entry.end >= first && (!filter || entry.status === filter));
    root.querySelector('[data-month]').textContent = month.toLocaleDateString('en', {month: 'long', year: 'numeric'});
    grid.style.setProperty('--days', days);
    grid.innerHTML = '<div class="roadmap-track day-heading">Track</div>' + Array.from({length: days}, (_, offset) => {
      const day = new Date(year, index, offset + 1);
      return `<div class="roadmap-day ${calendarDate(day) === calendarDate(today) ? 'roadmap-today' : ''}"><small>${day.toLocaleDateString('en', {weekday: 'short'}).slice(0, 1)}</small>${offset + 1}</div>`;
    }).join('');
    for (const entry of visible) {
      const row = document.createElement('div');
      row.className = 'roadmap-row';
      const track = document.createElement('span');
      track.className = 'roadmap-track';
      track.textContent = entry.track;
      const bar = document.createElement('button');
      bar.type = 'button';
      bar.className = 'roadmap-bar phase-' + states.indexOf(entry.status);
      bar.style.gridColumn = (entry.start <= first ? 2 : Number(entry.start.slice(-2)) + 1) + ' / ' +
        (entry.end >= last ? days + 2 : Number(entry.end.slice(-2)) + 2);
      bar.textContent = entry.title;
      bar.title = [entry.title, entry.status, entry.start + ' to ' + entry.end].join(' · ');
      bar.addEventListener('click', () => edit(entry));
      row.append(track, bar);
      grid.append(row);
    }
    if (!visible.length) {
      const empty = document.createElement('p');
      empty.className = 'roadmap-empty';
      empty.textContent = 'No scheduled work for this view.';
      grid.append(empty);
    }
    notice.textContent = visible.length + ' scheduled · Select a bar to edit it.';
  }

  function edit(entry) {
    selected = entry?.id;
    form.reset();
    form.elements.end.setCustomValidity('');
    form.querySelector('h3').textContent = entry ? 'Edit scheduled work' : 'Schedule work';
    form.elements.title.value = entry?.title ?? '';
    form.elements.track.value = entry?.track ?? '';
    form.elements.start.value = entry?.start ?? calendarDate(month);
    form.elements.end.value = entry?.end ?? calendarDate(month);
    form.elements.status.value = entry?.status ?? 'Planning';
    form.hidden = false;
    form.elements.title.focus();
  }

  for (const [selector, offset] of [['[data-prev]', -1], ['[data-next]', 1]]) {
    root.querySelector(selector).addEventListener('click', () => {
      month = new Date(month.getFullYear(), month.getMonth() + offset, 1);
      draw();
    });
  }
  root.querySelector('[data-today]').addEventListener('click', () => {
    month = new Date(today.getFullYear(), today.getMonth(), 1);
    draw();
    grid.querySelector('.roadmap-today')?.scrollIntoView({block: 'nearest', inline: 'center'});
  });
  root.querySelector('[data-filter]').addEventListener('change', event => {
    filter = event.target.value;
    draw();
  });
  root.querySelector('[data-add]').addEventListener('click', () => edit());
  form.querySelector('[data-cancel]').addEventListener('click', () => { form.hidden = true; });
  form.addEventListener('input', () => form.elements.end.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const {title, track, start, end, status} = Object.fromEntries(new FormData(form));
    if (!title.trim() || !track.trim()) return;
    if (end < start) {
      form.elements.end.setCustomValidity('End must be on or after the start date.');
      form.elements.end.reportValidity();
      return;
    }
    const entry = {id: selected ?? crypto.randomUUID(), title: title.trim(), track: track.trim(), start, end, status};
    const index = entries.findIndex(item => item.id === entry.id);
    if (index === -1) entries.push(entry);
    else entries[index] = entry;
    const [year, nextMonth] = start.split('-').map(Number);
    month = new Date(year, nextMonth - 1, 1);
    filter = '';
    root.querySelector('[data-filter]').value = '';
    form.hidden = true;
    draw();
    saveBoardData(key, entries, notice, 'Schedule saved on this device.');
  });
  draw();
}

function renderCodeAgent(root) {
  const key = 'colift-code-draft';
  const starter = `<style>
  body { margin: 0; font: 16px system-ui; color: #16392e; background: #eaf4ec; }
  main { max-width: 720px; margin: auto; padding: 52px 24px; }
  h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1; letter-spacing: -.05em; }
  p { max-width: 360px; line-height: 1.6; }
  span { display: inline-block; padding: 10px 16px; border-radius: 25px; background: #16392e; color: white; }
</style>

<main>
  <small>coLift · Growth workspace</small>
  <h1>Find your next growth opportunity.</h1>
  <p>Bring customer signals, campaigns, and experiments into one workspace.</p>
  <span>Explore the workspace</span>
</main>`;
  const draft = readBoardData(key, {source: starter, checks: []});
  const steps = ['Plan page sections', 'Write hero and benefits', 'Review desktop preview', 'Review mobile preview'];
  root.innerHTML = `<section class="flow-surface code-workbench">
    <header class="flow-toolbar"><div><h2>Landing page draft</h2><small>landing-page.html</small></div>
      <div class="code-switch" aria-label="Editor view"><button data-code aria-pressed="true">Code</button><button data-preview aria-pressed="false">Visual</button></div>
    </header>
    <div class="editor-panel">
      <label for="landing-source">HTML / CSS</label>
      <textarea id="landing-source" spellcheck="false" wrap="off" rows="17"></textarea>
    </div>
    <div class="visual-panel" hidden>
      <div class="preview-controls" aria-label="Preview width"><button data-desktop aria-pressed="true">Desktop</button><button data-mobile aria-pressed="false">Mobile</button></div>
      <iframe title="Landing page draft preview" sandbox=""></iframe>
    </div>
    <div class="flow-toolbar code-actions"><p class="flow-notice" role="status">Example draft · Edits are stored locally when saved.</p><button class="flow-primary" data-save>Save draft</button></div>
    <section class="build-checklist"><h3>Build checklist</h3>
      ${steps.map((step, index) => `<label><input type="checkbox" value="${index}"> ${step}</label>`).join('')}
    </section>
  </section>`;
  const source = root.querySelector('textarea');
  const editor = root.querySelector('.editor-panel');
  const visual = root.querySelector('.visual-panel');
  const frame = root.querySelector('iframe');
  const notice = root.querySelector('.flow-notice');
  const checks = [...root.querySelectorAll('input[type="checkbox"]')];
  source.value = draft.source;
  checks.forEach(check => { check.checked = draft.checks.includes(check.value); });

  function setView(isVisual) {
    editor.hidden = isVisual;
    visual.hidden = !isVisual;
    root.querySelector('[data-code]').setAttribute('aria-pressed', String(!isVisual));
    root.querySelector('[data-preview]').setAttribute('aria-pressed', String(isVisual));
    if (isVisual) frame.srcdoc = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:">' + source.value;
  }

  function setWidth(isMobile) {
    visual.classList.toggle('mobile-preview', isMobile);
    root.querySelector('[data-desktop]').setAttribute('aria-pressed', String(!isMobile));
    root.querySelector('[data-mobile]').setAttribute('aria-pressed', String(isMobile));
  }

  root.querySelector('[data-code]').addEventListener('click', () => setView(false));
  root.querySelector('[data-preview]').addEventListener('click', () => setView(true));
  root.querySelector('[data-desktop]').addEventListener('click', () => setWidth(false));
  root.querySelector('[data-mobile]').addEventListener('click', () => setWidth(true));
  root.querySelector('[data-save]').addEventListener('click', () => {
    saveBoardData(key, {source: source.value, checks: checks.filter(check => check.checked).map(check => check.value)}, notice, 'Draft and checklist saved on this device.');
  });
}
