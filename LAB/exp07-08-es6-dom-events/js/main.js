(() => {
  // --- Part A: ES6 Demo Runner ---
  const es6Console = document.getElementById('es6Console');
  const runEs6Btn = document.getElementById('runEs6Btn');

  async function executeES6() {
    es6Console.textContent = 'Running ES6 features (including async/await Promise)...';
    const result = await window.Exp0708ES6.runES6Demo({ delayMs: 150 });
    es6Console.textContent = ['=== Part A: ES6 Features Output ===', ...result.logs].join('\n');
  }

  runEs6Btn.addEventListener('click', executeES6);
  executeES6();

  // Graceful note if opened directly via file:// where browser blocks ES modules
  const moduleOutput = document.getElementById('moduleOutput');
  if (window.location.protocol === 'file:' && moduleOutput) {
    moduleOutput.textContent =
      'Note: ES6 <script type="module"> requires HTTP (use VS Code Live Server) due to browser file:// CORS policy.';
  }

  // --- Part B: DOM Manipulation Lab ---
  const domStage = document.getElementById('domStage');
  const domHeading = document.getElementById('domHeading');
  const domHeadingInput = document.getElementById('domHeadingInput');
  const domList = document.getElementById('domList');
  const domInspector = document.getElementById('domInspector');

  let cardCounter = 2;

  const updateDomInspector = () => {
    const first = domList.firstElementChild ? domList.firstElementChild.textContent : 'None';
    const last = domList.lastElementChild ? domList.lastElementChild.textContent : 'None';
    const highlighted = domStage.classList.contains('highlight');
    const stageStatus = domStage.getAttribute('data-status') || 'default';
    domInspector.textContent = `Stage class="highlight": ${highlighted} | data-status="${stageStatus}" | Children: ${domList.children.length} | First: "${first}" | Last: "${last}"`;
  };

  document.getElementById('applyHeadingBtn').addEventListener('click', () => {
    const val = domHeadingInput.value.trim();
    domHeading.textContent = val || 'Dynamic DOM Heading';
    updateDomInspector();
  });

  document.getElementById('toggleHighlightBtn').addEventListener('click', () => {
    domStage.classList.toggle('highlight');
    const isHighlighted = domStage.classList.contains('highlight');
    domStage.setAttribute('data-status', isHighlighted ? 'highlighted' : 'normal');
    updateDomInspector();
  });

  document.getElementById('appendCardBtn').addEventListener('click', () => {
    cardCounter += 1;
    const card = document.createElement('div');
    card.className = 'dom-card';
    card.textContent = `Dynamic Node #${cardCounter} (append)`;
    domList.append(card);
    updateDomInspector();
  });

  document.getElementById('prependCardBtn').addEventListener('click', () => {
    cardCounter += 1;
    const card = document.createElement('div');
    card.className = 'dom-card';
    card.textContent = `Priority Node #${cardCounter} (prepend)`;
    domList.prepend(card);
    updateDomInspector();
  });

  document.getElementById('removeCardBtn').addEventListener('click', () => {
    const last = domList.lastElementChild;
    if (last) last.remove();
    updateDomInspector();
  });

  updateDomInspector();

  // --- Part C: Event Handling, Bubbling & Delegation ---
  const eventLog = document.getElementById('eventLog');
  const eventHistory = [];
  const logEvent = (line) => {
    eventHistory.unshift(`[${new Date().toLocaleTimeString()}] ${line}`);
    if (eventHistory.length > 10) eventHistory.pop();
    eventLog.textContent = eventHistory.join('\n');
  };

  // Bubbling vs stopPropagation()
  const outerZone = document.getElementById('outerZone');
  const innerBtn = document.getElementById('innerBtn');
  const stopPropCheck = document.getElementById('stopPropCheck');

  outerZone.addEventListener('click', (event) => {
    logEvent(`Bubbling → #outerZone clicked (target: ${event.target.id || event.target.tagName})`);
  });

  innerBtn.addEventListener('click', (event) => {
    if (stopPropCheck.checked) {
      event.stopPropagation();
      logEvent('Target → #innerBtn clicked (stopPropagation() active, outer blocked)');
    } else {
      logEvent('Target → #innerBtn clicked (bubbling to #outerZone...)');
    }
  });

  // Keyboard & Form events
  const keyInput = document.getElementById('keyInput');
  const eventForm = document.getElementById('eventForm');

  keyInput.addEventListener('keydown', (event) => {
    logEvent(`keydown → key="${event.key}", code="${event.code}", ctrl=${event.ctrlKey}, shift=${event.shiftKey}`);
  });

  keyInput.addEventListener('input', (event) => {
    document.getElementById('charCount').textContent = `Characters: ${event.target.value.length}`;
  });

  eventForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = keyInput.value.trim() || '(empty)';
    logEvent(`submit → preventDefault() stopped reload! Submitted: "${text}"`);
  });

  // Event Delegation
  const delegatedList = document.getElementById('delegatedList');
  const addDelegatedBtn = document.getElementById('addDelegatedBtn');
  let delegatedCount = 3;

  delegatedList.addEventListener('click', (event) => {
    if (event.target.tagName === 'LI') {
      event.target.classList.toggle('done');
      logEvent(`Delegation → toggled "${event.target.textContent}"`);
    }
  });

  addDelegatedBtn.addEventListener('click', () => {
    delegatedCount += 1;
    const li = document.createElement('li');
    li.textContent = `Dynamic Task ${delegatedCount} (click me)`;
    delegatedList.append(li);
    logEvent(`DOM + Delegation → added "${li.textContent}" without extra listener`);
  });

  document.getElementById('clearEventLogBtn').addEventListener('click', () => {
    eventHistory.length = 0;
    eventLog.textContent = 'Interact with the controls to inspect live DOM events...';
  });
})();
