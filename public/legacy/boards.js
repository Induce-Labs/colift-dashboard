const __coliftMemoryStore = new Map();

function coliftUid() {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const buf = new Uint8Array(16);
      crypto.getRandomValues(buf);
      buf[6] = (buf[6] & 0x0f) | 0x40;
      buf[8] = (buf[8] & 0x3f) | 0x80;
      const hex = Array.from(buf, b => b.toString(16).padStart(2, '0')).join('');
      return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    }
  } catch {}
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

function coliftStorageGet(key) {
  try {
    const v = localStorage.getItem(key);
    if (v !== null) return v;
  } catch {}
  return __coliftMemoryStore.has(key) ? __coliftMemoryStore.get(key) : null;
}

function coliftStorageSet(key, value) {
  __coliftMemoryStore.set(key, value);
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function readBoardData(key, fallback) {
  try {
    const raw = coliftStorageGet(key);
    return raw !== null ? (JSON.parse(raw) ?? fallback) : fallback;
  } catch {
    return fallback;
  }
}

function saveBoardData(key, value, notice, message) {
  const ok = coliftStorageSet(key, JSON.stringify(value));
  notice.textContent = ok
    ? message
    : 'Browser storage is unavailable or full. This change is only available on this screen.';
}

function renderExperimentalBoard(root) {
  const key = 'colift-experimental-board';
  const board = readBoardData(key, {
    cards: [
      {id: 'signal', title: 'Customer signal', body: 'Visitors want to see how the product works before booking a demo.', kind: 'Signal', x: 30, y: 58},
      {id: 'hypothesis', title: 'Show the product earlier', body: 'A short walkthrough near the headline could lead to more demo requests.', kind: 'Hypothesis', x: 263, y: 116},
      {id: 'test', title: 'Test two hero layouts', body: 'Compare the current page with a version that includes a walkthrough.', kind: 'Experiment', x: 496, y: 58},
    ],
    links: [['signal', 'hypothesis'], ['hypothesis', 'test']],
    comments: {},
  });
  root.innerHTML = `<section class="experiment">
    <header class="board-toolbar"><strong>Experiment canvas</strong><div>
      <button type="button" data-add>＋ Add idea</button>
      <button type="button" data-connect aria-pressed="false">↝ Connect</button>
    </div></header>
    <div class="canvas-help" role="status">Example board · Select an idea to open its discussion.</div>
    <div class="canvas-scroll" tabindex="0" aria-label="Scrollable experiment canvas"><div class="idea-canvas"><div class="connections" aria-hidden="true"></div></div></div>
    <section class="discussion">
      <div><h2>Idea discussion</h2><p data-discussion-label></p></div>
      <ul class="comments"></ul>
      <form data-comment>
        <label class="sr-only" for="board-comment">Comment</label>
        <input id="board-comment" placeholder="Write a comment…" maxlength="500" required>
        <button>Post</button>
      </form>
    </section>
  </section>`;
  const help = root.querySelector('.canvas-help');
  const canvas = root.querySelector('.idea-canvas');
  const scroll = root.querySelector('.canvas-scroll');
  const connections = root.querySelector('.connections');
  const connectButton = root.querySelector('[data-connect]');
  const commentForm = root.querySelector('[data-comment]');
  let selected = board.cards[0]?.id;
  let connecting = false;
  let source;

  function save(message) {
    saveBoardData(key, board, help, message);
  }

  function drawConnections() {
    connections.replaceChildren();
    for (const [start, end] of board.links) {
      const a = board.cards.find(card => card.id === start);
      const b = board.cards.find(card => card.id === end);
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const line = document.createElement('span');
      line.style.cssText = `left:${a.x + 92}px;top:${a.y + 52}px;width:${Math.hypot(dx, dy)}px;transform:rotate(${Math.atan2(dy, dx)}rad)`;
      connections.append(line);
    }
  }

  function drawDiscussion() {
    const card = board.cards.find(item => item.id === selected);
    root.querySelector('[data-discussion-label]').textContent = card?.title || 'Select an idea to start a discussion.';
    commentForm.hidden = !card;
    const comments = (board.comments[selected] ?? []).map(value => {
      const item = document.createElement('li');
      item.textContent = value;
      return item;
    });
    root.querySelector('.comments').replaceChildren(...comments);
  }

  function stopConnecting() {
    connecting = false;
    source = undefined;
    connectButton.setAttribute('aria-pressed', 'false');
  }

  function choose(card) {
    if (connecting) {
      if (!source) {
        source = card.id;
        help.textContent = 'Select a different idea to complete the connection.';
      } else if (source !== card.id) {
        const exists = board.links.some(link => link.includes(source) && link.includes(card.id));
        if (!exists) board.links.push([source, card.id]);
        stopConnecting();
        save(exists ? 'These ideas are already connected.' : 'Ideas connected.');
      }
    }
    selected = card.id;
    refreshSelection();
    drawConnections();
    drawDiscussion();
  }

  function refreshSelection() {
    canvas.querySelectorAll('.idea-select').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.id === selected));
    });
  }

  function addCard(card) {
    const element = document.createElement('article');
    element.className = 'idea-card';
    const button = document.createElement('button');
    button.className = 'idea-select';
    button.type = 'button';
    button.dataset.id = card.id;
    const kind = document.createElement('small');
    kind.textContent = card.kind;
    const title = document.createElement('strong');
    title.textContent = card.title;
    const body = document.createElement('p');
    body.textContent = card.body;
    button.append(kind, title, body);
    button.addEventListener('click', () => choose(card));
    const grip = document.createElement('button');
    grip.type = 'button';
    grip.className = 'idea-grip';
    grip.textContent = '⠿';
    grip.setAttribute('aria-label', 'Move ' + card.title + ' (arrow keys or drag)');
    element.append(button, grip);
    canvas.append(element);

    function position(x, y) {
      card.x = Math.min(canvas.clientWidth - element.offsetWidth, Math.max(0, x));
      card.y = Math.min(canvas.clientHeight - element.offsetHeight, Math.max(0, y));
      element.style.left = card.x + 'px';
      element.style.top = card.y + 'px';
      drawConnections();
    }
    position(card.x, card.y);
    let drag;
    grip.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      grip.setPointerCapture(event.pointerId);
      drag = {id: event.pointerId, x: card.x - event.clientX, y: card.y - event.clientY};
    });
    grip.addEventListener('pointermove', event => {
      if (drag?.id === event.pointerId) position(drag.x + event.clientX, drag.y + event.clientY);
    });
    grip.addEventListener('lostpointercapture', () => {
      drag = undefined;
      save('Idea position saved.');
    });
    grip.addEventListener('keydown', event => {
      const step = {ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12]}[event.key];
      if (!step) return;
      event.preventDefault();
      position(card.x + step[0], card.y + step[1]);
      save('Idea position saved.');
    });
  }

  root.querySelector('[data-add]').addEventListener('click', () => {
    if (root.querySelector('.idea-form')) return;
    const form = document.createElement('form');
    form.className = 'idea-form';
    form.innerHTML = '<label>Idea title<input name="title" required maxlength="80"></label><label>Details<textarea name="body" rows="2" maxlength="300"></textarea></label><div><button type="submit">Add to canvas</button> <button type="button" data-cancel>Cancel</button></div>';
    scroll.before(form);
    form.elements.title.focus();
    form.querySelector('[data-cancel]').addEventListener('click', () => form.remove());
    form.addEventListener('submit', event => {
      event.preventDefault();
      const title = form.elements.title.value.trim();
      if (!title) return;
      const card = {id: coliftUid(), title, body: form.elements.body.value.trim(), kind: 'Idea', x: 28 + (board.cards.length % 3) * 220, y: 272 + (board.cards.length % 4) * 20};
      board.cards.push(card);
      addCard(card);
      stopConnecting();
      choose(card);
      form.remove();
      canvas.querySelector('[aria-pressed="true"]').focus();
      save('Idea added.');
    });
  });
  connectButton.addEventListener('click', () => {
    if (connecting) {
      stopConnecting();
      help.textContent = 'Connection cancelled.';
    } else {
      connecting = true;
      connectButton.setAttribute('aria-pressed', 'true');
      help.textContent = 'Select two ideas to connect them.';
    }
  });
  commentForm.addEventListener('submit', event => {
    event.preventDefault();
    const field = commentForm.querySelector('input');
    const comment = field.value.trim();
    if (!comment || !selected) return;
    (board.comments[selected] ??= []).push(comment);
    field.value = '';
    drawDiscussion();
    save('Comment saved on this device.');
  });
  board.cards.forEach(addCard);
  refreshSelection();
  drawDiscussion();
}

function renderSketchBoard(root) {
  const key = 'colift-sketch-drafts';
  const drafts = readBoardData(key, []);
  const starters = [
    {kind: 'Image', name: 'Product still', art: 'still', prompt: 'Create a studio product still with soft side lighting, a mint backdrop, and space for a headline.'},
    {kind: 'Video', name: 'Launch teaser', art: 'teaser', prompt: 'Storyboard a short launch teaser with a slow opening reveal, quick product close-ups, and a closing title.'},
    {kind: 'Image', name: 'Campaign visual', art: 'campaign', prompt: 'Create a bold campaign visual with layered shapes, deep violet shadows, and room for a short call to action.'},
  ];
  root.innerHTML = `<section class="sketch">
    <div class="sketch-stage">
      <h2>What are you making?</h2>
      <form class="sketch-form">
        <label class="sr-only" for="sketch-prompt">Creative prompt</label>
        <textarea id="sketch-prompt" name="prompt" rows="3" maxlength="1500" placeholder="Describe an image or video…" required></textarea>
        <div class="sketch-tools">
          <fieldset><legend class="sr-only">Output type</legend>
            <label><input type="radio" name="kind" value="Image" checked><span>Image</span></label>
            <label><input type="radio" name="kind" value="Video"><span>Video</span></label>
          </fieldset>
          <label class="reference-picker">＋ Reference<input type="file" name="reference" accept="image/png,image/jpeg,image/webp"></label>
          <button class="save-draft" type="submit">Save draft ↗</button>
        </div>
        <div class="reference-preview" hidden><img alt="Attached reference"><button type="button" data-clear>Remove reference</button></div>
      </form>
      <p class="sketch-status" role="status">Drafts are stored on this device. Media generation requires a model connection.</p>
    </div>
    <section class="sketch-starters"><h2>Start with a concept</h2><div>
      ${starters.map(({kind, name, art}, index) => `<button type="button" class="concept ${art}" data-starter="${index}"><small>${kind}</small><strong>${name}</strong><span aria-hidden="true">↗</span></button>`).join('')}
    </div></section>
    <section class="sketch-drafts"><h2>Saved drafts</h2><ul></ul></section>
  </section>`;
  const form = root.querySelector('form');
  const status = root.querySelector('.sketch-status');
  const preview = root.querySelector('.reference-preview');
  const list = root.querySelector('.sketch-drafts ul');
  let reference = '';
  let editingId;
  let uploadVersion = 0;

  function showReference(value) {
    reference = value;
    preview.hidden = !value;
    if (value) preview.querySelector('img').src = value;
    else preview.querySelector('img').removeAttribute('src');
  }

  function loadDraft({id, kind, prompt, image = ''}) {
    uploadVersion++;
    editingId = id;
    form.elements.kind.value = kind;
    form.elements.prompt.value = prompt;
    form.elements.reference.value = '';
    showReference(image);
    form.elements.prompt.focus();
  }

  function showDrafts() {
    list.replaceChildren();
    if (!drafts.length) {
      const empty = document.createElement('li');
      empty.textContent = 'Your saved drafts will appear here.';
      list.append(empty);
    }
    for (const draft of drafts) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = draft.kind + ' · ' + draft.prompt;
      button.addEventListener('click', () => loadDraft(draft));
      item.append(button);
      list.append(item);
    }
  }

  for (const button of root.querySelectorAll('[data-starter]')) {
    button.addEventListener('click', () => loadDraft(starters[button.dataset.starter]));
  }
  preview.querySelector('button').addEventListener('click', () => {
    uploadVersion++;
    form.elements.reference.value = '';
    showReference('');
  });
  form.elements.reference.addEventListener('change', () => {
    const version = ++uploadVersion;
    const [file] = form.elements.reference.files;
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 1024 * 1024) {
      status.textContent = 'Choose a PNG, JPEG, or WebP image up to 1 MB.';
      form.elements.reference.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (version !== uploadVersion) return;
      showReference(reader.result);
      status.textContent = 'Reference attached.';
    };
    reader.onerror = () => {
      if (version === uploadVersion) status.textContent = 'The reference could not be read.';
    };
    reader.readAsDataURL(file);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const prompt = form.elements.prompt.value.trim();
    if (!prompt) return;
    const id = editingId ?? coliftUid();
    const draft = {id, prompt, kind: form.elements.kind.value, image: reference};
    const index = drafts.findIndex(item => item.id === id);
    if (index === -1) drafts.unshift(draft);
    else drafts[index] = draft;
    editingId = id;
    saveBoardData(key, drafts, status, 'Draft saved on this device.');
    showDrafts();
  });
  showDrafts();
}
