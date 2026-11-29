(() => {
  const {
    STORAGE_KEY,
    THEME_KEY,
    DRAFT_KEY,
    CATEGORIES,
    getNotes,
    saveNotes,
    addNote,
    updateNote,
    toggleNote,
    deleteNote,
    reorderNotes,
    filterNotes,
    importNotesFromJson
  } = window.NotesStore;

  const addNoteForm = document.getElementById('addNoteForm');
  const noteInput = document.getElementById('noteInput');
  const categorySelect = document.getElementById('categorySelect');
  const draftHint = document.getElementById('draftHint');
  const feedbackAlert = document.getElementById('feedbackAlert');
  const searchInput = document.getElementById('searchInput');
  const statusFilter = document.getElementById('statusFilter');
  const categoryFilter = document.getElementById('categoryFilter');
  const clearAllBtn = document.getElementById('clearAllBtn');
  const notesSummary = document.getElementById('notesSummary');
  const notesList = document.getElementById('notesList');
  const storagePreview = document.getElementById('storagePreview');
  const storageStats = document.getElementById('storageStats');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const exportBtn = document.getElementById('exportBtn');
  const importFileInput = document.getElementById('importFileInput');

  let editingId = null;
  let draggedNoteId = null;

  function showFeedback(message, isError = false) {
    feedbackAlert.textContent = message;
    feedbackAlert.className = `alert ${isError ? 'alert-error' : 'alert-success'}`;
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeToggleBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  }

  function updateDraftHint(value) {
    draftHint.textContent = value
      ? `Session draft saved (${value.length} chars in sessionStorage)`
      : 'Session draft: empty';
  }

  function formatTimestamp(isoString) {
    if (!isoString) return 'Never';
    const d = new Date(isoString);
    return Number.isNaN(d.getTime()) ? isoString : d.toLocaleString();
  }

  function updateStorageInspector(allNotes) {
    const raw = localStorage.getItem(STORAGE_KEY) || '[]';
    const bytes = new Blob([raw]).size;
    storageStats.textContent = `${bytes} bytes (${allNotes.length} record${allNotes.length === 1 ? '' : 's'})`;
    storagePreview.textContent = JSON.stringify(allNotes, null, 2);
  }

  function moveNoteStep(noteId, offset) {
    const notes = getNotes();
    const index = notes.findIndex((n) => n.id === noteId);
    const targetIndex = index + offset;
    if (index === -1 || targetIndex < 0 || targetIndex >= notes.length) return;
    reorderNotes(noteId, notes[targetIndex].id);
    renderNotes();
  }

  function renderNotes() {
    const allNotes = getNotes();
    const filtered = filterNotes(allNotes, {
      search: searchInput.value,
      status: statusFilter.value,
      category: categoryFilter.value
    });

    const completedCount = allNotes.filter((n) => n.completed).length;
    notesSummary.textContent = `${allNotes.length} total • ${completedCount} completed • ${filtered.length} shown`;
    updateStorageInspector(allNotes);

    notesList.replaceChildren();

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent =
        allNotes.length === 0
          ? 'No notes saved yet. Add your first note above!'
          : 'No notes match your search or filter.';
      notesList.appendChild(empty);
      return;
    }

    filtered.forEach((note) => {
      const card = document.createElement('article');
      card.className = 'note-card';
      card.draggable = editingId !== note.id;
      card.dataset.id = String(note.id);

      // Drag and Drop reordering
      card.addEventListener('dragstart', (event) => {
        draggedNoteId = note.id;
        card.classList.add('dragging');
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', String(note.id));
        }
      });

      card.addEventListener('dragover', (event) => {
        event.preventDefault();
        if (draggedNoteId !== null && draggedNoteId !== note.id) {
          card.classList.add('drag-over');
        }
      });

      card.addEventListener('dragleave', () => {
        card.classList.remove('drag-over');
      });

      card.addEventListener('drop', (event) => {
        event.preventDefault();
        card.classList.remove('drag-over');
        if (draggedNoteId !== null && draggedNoteId !== note.id) {
          reorderNotes(draggedNoteId, note.id);
          renderNotes();
        }
      });

      card.addEventListener('dragend', () => {
        draggedNoteId = null;
        card.classList.remove('dragging');
        document.querySelectorAll('.note-card.drag-over').forEach((el) => el.classList.remove('drag-over'));
      });

      const topRow = document.createElement('div');
      topRow.className = 'note-top';

      const badges = document.createElement('div');
      badges.style.display = 'flex';
      badges.style.gap = '0.4rem';

      const catBadge = document.createElement('span');
      catBadge.className = 'badge';
      catBadge.textContent = note.category || 'Personal';
      badges.appendChild(catBadge);

      if (note.completed) {
        const doneBadge = document.createElement('span');
        doneBadge.className = 'badge badge-done';
        doneBadge.textContent = 'Completed';
        badges.appendChild(doneBadge);
      }

      const idTag = document.createElement('span');
      idTag.style.fontSize = '0.75rem';
      idTag.style.color = 'var(--subtext)';
      idTag.textContent = `#${note.id}`;

      topRow.append(badges, idTag);
      card.appendChild(topRow);

      if (editingId === note.id) {
        const editRow = document.createElement('div');
        editRow.className = 'edit-row';

        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.value = note.text;
        editInput.setAttribute('aria-label', 'Edit note text');

        const editCategory = document.createElement('select');
        CATEGORIES.forEach((cat) => {
          const opt = document.createElement('option');
          opt.value = cat;
          opt.textContent = cat;
          editCategory.appendChild(opt);
        });
        editCategory.value = CATEGORIES.includes(note.category) ? note.category : 'Personal';

        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.className = 'btn btn-primary btn-sm';
        saveBtn.textContent = 'Save';

        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'btn btn-sm';
        cancelBtn.textContent = 'Cancel';

        const commitEdit = () => {
          const res = updateNote(note.id, editInput.value, editCategory.value);
          if (!res.ok) {
            showFeedback(res.error, true);
            return;
          }
          editingId = null;
          showFeedback('Note updated and saved to localStorage.');
          renderNotes();
        };

        saveBtn.addEventListener('click', commitEdit);
        cancelBtn.addEventListener('click', () => {
          editingId = null;
          renderNotes();
        });
        editInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commitEdit();
          } else if (e.key === 'Escape') {
            editingId = null;
            renderNotes();
          }
        });

        editRow.append(editInput, editCategory, saveBtn, cancelBtn);
        card.appendChild(editRow);
      } else {
        const textP = document.createElement('p');
        textP.className = `note-text ${note.completed ? 'done' : ''}`;
        textP.textContent = note.text;
        card.appendChild(textP);
      }

      const metaRow = document.createElement('div');
      metaRow.className = 'note-meta';

      const timeInfo = document.createElement('span');
      timeInfo.textContent = `Created: ${formatTimestamp(note.createdAt)}${note.updatedAt ? ` • Updated: ${formatTimestamp(note.updatedAt)}` : ''}`;

      const actions = document.createElement('div');
      actions.className = 'note-actions';

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'btn btn-sm';
      toggleBtn.textContent = note.completed ? 'Mark Active' : 'Complete';
      toggleBtn.addEventListener('click', () => {
        toggleNote(note.id);
        renderNotes();
      });

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'btn btn-sm';
      upBtn.textContent = '↑';
      upBtn.title = 'Move note up';
      upBtn.addEventListener('click', () => moveNoteStep(note.id, -1));

      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'btn btn-sm';
      downBtn.textContent = '↓';
      downBtn.title = 'Move note down';
      downBtn.addEventListener('click', () => moveNoteStep(note.id, 1));

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'btn btn-sm';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => {
        editingId = note.id;
        renderNotes();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-danger btn-sm';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', () => {
        deleteNote(note.id);
        if (editingId === note.id) editingId = null;
        showFeedback('Note deleted from localStorage.');
        renderNotes();
      });

      actions.append(toggleBtn, upBtn, downBtn, editBtn, delBtn);
      metaRow.append(timeInfo, actions);
      card.appendChild(metaRow);
      notesList.appendChild(card);
    });
  }

  // Event Listeners
  addNoteForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const res = addNote(noteInput.value, categorySelect.value);
    if (!res.ok) {
      showFeedback(res.error, true);
      return;
    }

    noteInput.value = '';
    sessionStorage.removeItem(DRAFT_KEY);
    updateDraftHint('');
    showFeedback(`Note #${res.note.id} saved to localStorage.`);
    renderNotes();
  });

  noteInput.addEventListener('input', () => {
    const val = noteInput.value;
    if (val) {
      sessionStorage.setItem(DRAFT_KEY, val);
    } else {
      sessionStorage.removeItem(DRAFT_KEY);
    }
    updateDraftHint(val);
  });

  [searchInput, statusFilter, categoryFilter].forEach((el) => {
    const evt = el.tagName === 'INPUT' ? 'input' : 'change';
    el.addEventListener(evt, renderNotes);
  });

  clearAllBtn.addEventListener('click', () => {
    if (getNotes().length === 0) return;
    if (window.confirm('Clear all notes from localStorage?')) {
      saveNotes([]);
      editingId = null;
      showFeedback('All notes cleared from localStorage.');
      renderNotes();
    }
  });

  themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  exportBtn.addEventListener('click', () => {
    const notes = getNotes();
    const blob = new Blob([JSON.stringify(notes, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'notes-backup.json';
    link.click();
    URL.revokeObjectURL(url);
    showFeedback(`Exported ${notes.length} note(s) as notes-backup.json.`);
  });

  importFileInput.addEventListener('change', (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importNotesFromJson(String(reader.result || ''));
      if (!res.ok) {
        showFeedback(res.error, true);
      } else {
        showFeedback(`Imported ${res.count} note(s) into localStorage.`);
        renderNotes();
      }
      importFileInput.value = '';
    };
    reader.readAsText(file);
  });

  // Restore saved preferences & draft on load
  applyTheme(localStorage.getItem(THEME_KEY) || 'light');
  const savedDraft = sessionStorage.getItem(DRAFT_KEY) || '';
  if (savedDraft) {
    noteInput.value = savedDraft;
    updateDraftHint(savedDraft);
  }
  window.addEventListener('load', renderNotes);
})();
