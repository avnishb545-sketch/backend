const assert = require('node:assert/strict');
const NotesStore = require('./notesStore');

function createMockStorage() {
  const store = new Map();
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
    removeItem(key) {
      store.delete(key);
    },
    clear() {
      store.clear();
    }
  };
}

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`PASS: ${name}`);
}

test('Rejects empty or whitespace-only notes and persists valid notes under "notes" key', () => {
  const storage = createMockStorage();
  assert.equal(NotesStore.addNote('', 'Study', storage).ok, false);
  assert.equal(NotesStore.addNote('   ', 'Study', storage).ok, false);

  const res1 = NotesStore.addNote('Finish L07 Notes App', 'Study', storage);
  assert.equal(res1.ok, true);
  assert.equal(res1.note.completed, false);
  assert.ok(res1.note.id && res1.note.createdAt);
  assert.equal(res1.note.updatedAt, null);

  const raw = storage.getItem('notes');
  const parsed = JSON.parse(raw);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].text, 'Finish L07 Notes App');
});

test('Handles corrupted JSON in localStorage safely without crashing', () => {
  const storage = createMockStorage();
  storage.setItem('notes', '{invalid-json');
  assert.deepEqual(NotesStore.getNotes(storage), []);
});

test('Updates note text, sets updatedAt timestamp, toggles completion, and deletes note', () => {
  const storage = createMockStorage();
  const a1 = NotesStore.addNote('First note', 'Personal', storage).note;
  const a2 = NotesStore.addNote('Second note', 'Work', storage).note;
  assert.notEqual(a1.id, a2.id);

  assert.equal(NotesStore.updateNote(a1.id, '   ', 'Personal', storage).ok, false);
  const up = NotesStore.updateNote(a1.id, 'Updated first note', 'Ideas', storage);
  assert.equal(up.ok, true);
  assert.equal(up.note.text, 'Updated first note');
  assert.equal(up.note.category, 'Ideas');
  assert.ok(up.note.updatedAt !== null);

  const tog = NotesStore.toggleNote(a1.id, storage);
  assert.equal(tog.note.completed, true);

  const del = NotesStore.deleteNote(a2.id, storage);
  assert.equal(del.ok, true);
  assert.equal(NotesStore.getNotes(storage).length, 1);
});

test('Reorders notes and filters by search, status, and category', () => {
  const storage = createMockStorage();
  const n1 = NotesStore.addNote('Alpha study', 'Study', storage).note;
  const n2 = NotesStore.addNote('Beta work', 'Work', storage).note;
  NotesStore.toggleNote(n2.id, storage);

  const reordered = NotesStore.reorderNotes(n2.id, n1.id, storage);
  assert.deepEqual(reordered.map((n) => n.id), [n1.id, n2.id]);

  const all = NotesStore.getNotes(storage);
  assert.equal(NotesStore.filterNotes(all, { search: 'alpha' }).length, 1);
  assert.equal(NotesStore.filterNotes(all, { status: 'completed' }).length, 1);
  assert.equal(NotesStore.filterNotes(all, { category: 'Study' }).length, 1);
});

test('Imports and validates JSON backup arrays cleanly', () => {
  const storage = createMockStorage();
  assert.equal(NotesStore.importNotesFromJson('not json', storage).ok, false);
  assert.equal(NotesStore.importNotesFromJson('{"foo":1}', storage).ok, false);

  const sampleExport = JSON.stringify([
    { id: 1, text: 'Imported note', category: 'Work', completed: true }
  ]);
  const res = NotesStore.importNotesFromJson(sampleExport, storage);
  assert.equal(res.ok, true);
  assert.equal(res.count, 1);
  assert.equal(NotesStore.getNotes(storage)[0].text, 'Imported note');
  assert.equal(NotesStore.getNotes(storage)[0].completed, true);
});

console.log(`\nAll ${passed} tests passed!`);
