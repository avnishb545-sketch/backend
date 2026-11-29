/**
 * Assignment 01 (L07 Section 12): Notes App Storage & CRUD Logic
 * Uses localStorage key "notes" and JSON serialization as specified in the L07 tutorial.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NotesStore = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const STORAGE_KEY = 'notes';
  const THEME_KEY = 'notes_theme';
  const DRAFT_KEY = 'note_draft';
  const CATEGORIES = ['Personal', 'Study', 'Work', 'Ideas'];

  let idSequence = 0;
  function generateUniqueId() {
    idSequence += 1;
    return Date.now() * 1000 + (idSequence % 1000);
  }

  function resolveStorage(storage) {
    if (storage) return storage;
    if (typeof localStorage !== 'undefined') return localStorage;
    throw new Error('Web Storage is unavailable.');
  }

  function getNotes(storage) {
    const store = resolveStorage(storage);
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveNotes(notes, storage) {
    const store = resolveStorage(storage);
    store.setItem(STORAGE_KEY, JSON.stringify(notes));
  }

  function addNote(rawText, category = 'Personal', storage) {
    const text = typeof rawText === 'string' ? rawText.trim() : '';
    if (!text) {
      return { ok: false, error: 'Note text cannot be empty.' };
    }

    const safeCategory = CATEGORIES.includes(category) ? category : 'Personal';
    const note = {
      id: generateUniqueId(),
      text,
      category: safeCategory,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: null
    };

    const notes = getNotes(storage);
    const updated = [note, ...notes];
    saveNotes(updated, storage);
    return { ok: true, note, notes: updated };
  }

  function updateNote(id, rawText, newCategory, storage) {
    const text = typeof rawText === 'string' ? rawText.trim() : '';
    if (!text) {
      return { ok: false, error: 'Updated note text cannot be empty.' };
    }

    const notes = getNotes(storage);
    const target = notes.find((n) => n.id === id);
    if (!target) {
      return { ok: false, error: 'Note not found.' };
    }

    const updatedNote = {
      ...target,
      text,
      category: CATEGORIES.includes(newCategory) ? newCategory : target.category || 'Personal',
      updatedAt: new Date().toISOString()
    };

    const updated = notes.map((n) => (n.id === id ? updatedNote : n));
    saveNotes(updated, storage);
    return { ok: true, note: updatedNote, notes: updated };
  }

  function toggleNote(id, storage) {
    const notes = getNotes(storage);
    const target = notes.find((n) => n.id === id);
    if (!target) {
      return { ok: false, error: 'Note not found.' };
    }

    const updatedNote = {
      ...target,
      completed: !target.completed,
      updatedAt: new Date().toISOString()
    };

    const updated = notes.map((n) => (n.id === id ? updatedNote : n));
    saveNotes(updated, storage);
    return { ok: true, note: updatedNote, notes: updated };
  }

  function deleteNote(id, storage) {
    const notes = getNotes(storage);
    const exists = notes.some((n) => n.id === id);
    if (!exists) {
      return { ok: false, error: 'Note not found.' };
    }
    const updated = notes.filter((n) => n.id !== id);
    saveNotes(updated, storage);
    return { ok: true, notes: updated };
  }

  function reorderNotes(fromId, toId, storage) {
    if (fromId === toId) return getNotes(storage);
    const notes = [...getNotes(storage)];
    const fromIndex = notes.findIndex((n) => n.id === fromId);
    const toIndex = notes.findIndex((n) => n.id === toId);
    if (fromIndex === -1 || toIndex === -1) return notes;

    const [moved] = notes.splice(fromIndex, 1);
    notes.splice(toIndex, 0, moved);
    saveNotes(notes, storage);
    return notes;
  }

  function filterNotes(notes, { search = '', status = 'all', category = 'ALL' } = {}) {
    const term = String(search).trim().toLowerCase();
    return notes.filter((note) => {
      const matchesSearch =
        !term ||
        String(note.text).toLowerCase().includes(term) ||
        String(note.category || '').toLowerCase().includes(term);

      const matchesStatus =
        status === 'all' ||
        (status === 'active' && !note.completed) ||
        (status === 'completed' && Boolean(note.completed));

      const matchesCategory = category === 'ALL' || note.category === category;
      return matchesSearch && matchesStatus && matchesCategory;
    });
  }

  function importNotesFromJson(rawJson, storage) {
    let parsed;
    try {
      parsed = JSON.parse(rawJson);
    } catch {
      return { ok: false, error: 'Invalid JSON file.' };
    }

    const sourceList = Array.isArray(parsed) ? parsed : parsed && Array.isArray(parsed.notes) ? parsed.notes : null;
    if (!sourceList) {
      return { ok: false, error: 'JSON must be an array of note objects.' };
    }

    const normalized = [];
    for (const item of sourceList) {
      if (!item || typeof item.text !== 'string' || !item.text.trim()) continue;
      normalized.push({
        id: typeof item.id === 'number' ? item.id : generateUniqueId(),
        text: item.text.trim(),
        category: CATEGORIES.includes(item.category) ? item.category : 'Personal',
        completed: Boolean(item.completed),
        createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
        updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : null
      });
    }

    if (normalized.length === 0 && sourceList.length > 0) {
      return { ok: false, error: 'No valid notes found in the imported JSON.' };
    }

    saveNotes(normalized, storage);
    return { ok: true, count: normalized.length, notes: normalized };
  }

  return {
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
  };
});
