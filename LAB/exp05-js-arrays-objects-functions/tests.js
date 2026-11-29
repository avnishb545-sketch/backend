const assert = require('node:assert/strict');

const { runArraysDemo } = require('./js/01_arrays');
const { runObjectsDemo } = require('./js/02_objects');
const {
  calculatePercentage,
  getGrade,
  sumAll,
  processMarks,
  createGradeEvaluator,
  runFunctionsDemo
} = require('./js/03_functions');
const { createDataManager, DEFAULT_RECORDS } = require('./js/dataManager');

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`PASS: ${name}`);
}

test('Program 1 (Arrays) runs and computes expected summary', () => {
  const result = runArraysDemo();
  assert.ok(Array.isArray(result.logs) && result.logs.length >= 10);
  assert.equal(result.summary.initialCount, 5);
  assert.equal(result.summary.average, 78);
  assert.equal(result.summary.highest, 91);
  assert.equal(result.summary.distinctionCount, 2);
});

test('Program 2 (Objects) demonstrates immutable copy and optional chaining', () => {
  const result = runObjectsDemo();
  assert.ok(Array.isArray(result.logs) && result.logs.length >= 8);
  assert.equal(result.summary.originalSemester, 4);
  assert.equal(result.summary.promotedSemester, 5);
  assert.equal(result.summary.guardianPhone, 'Not Provided');
});

test('Program 3 (Functions) covers defaults, rest params, HOF, and closures', () => {
  assert.equal(calculatePercentage(420, 500), 84);
  assert.equal(calculatePercentage(88), 88);
  assert.equal(calculatePercentage(50, 0), 0);
  assert.equal(getGrade(92), 'A+');
  assert.equal(getGrade(39), 'F');
  assert.equal(sumAll(10, 20, 30, 40), 100);
  assert.deepEqual(processMarks([10, 20], (n) => n * 2), [20, 40]);

  const evalFn = createGradeEvaluator(40);
  assert.equal(evalFn('A', 40).status, 'Pass');
  assert.equal(evalFn('B', 39).evaluationNumber, 2);

  const demo = runFunctionsDemo();
  assert.equal(demo.summary.percentageSample, 84);
});

test('DataManager initializes with enriched records and does not expose mutable internal state', () => {
  const manager = createDataManager();
  const list = manager.getAll();
  assert.equal(list.length, DEFAULT_RECORDS.length);
  list[0].marks = 0;
  assert.notEqual(manager.findById(list[0].id).marks, 0);
});

test('DataManager addRecord validates inputs and rejects duplicates or empty marks', () => {
  const manager = createDataManager();

  assert.equal(manager.addRecord({ id: 101, name: 'Dup', department: 'CSE', marks: 50 }).ok, false);
  assert.equal(manager.addRecord({ id: -5, name: 'Bad ID', department: 'CSE', marks: 50 }).ok, false);
  assert.equal(manager.addRecord({ id: 200, name: ' ', department: 'CSE', marks: 50 }).ok, false);
  assert.equal(manager.addRecord({ id: 200, name: 'No Dept', department: '', marks: 50 }).ok, false);
  assert.equal(manager.addRecord({ id: 200, name: 'Empty Marks', department: 'CSE', marks: '' }).ok, false);
  assert.equal(manager.addRecord({ id: 200, name: 'High Marks', department: 'CSE', marks: 101 }).ok, false);

  const added = manager.addRecord({ id: 107, name: '  Vikram Rao  ', department: 'CSE', marks: 82.5 });
  assert.equal(added.ok, true);
  assert.equal(added.data.name, 'Vikram Rao');
  assert.equal(added.data.grade, 'A');
  assert.equal(added.data.status, 'Pass');
});

test('DataManager updateMarks and deleteRecord handle valid and missing IDs', () => {
  const manager = createDataManager();

  assert.equal(manager.updateMarks(999, 75).ok, false);
  assert.equal(manager.updateMarks(103, '').ok, false);
  assert.equal(manager.updateMarks(103, -1).ok, false);

  const updated = manager.updateMarks(103, 58);
  assert.equal(updated.ok, true);
  assert.equal(updated.data.status, 'Pass');
  assert.equal(updated.data.grade, 'C');

  assert.equal(manager.deleteRecord(999).ok, false);
  const removed = manager.deleteRecord(103);
  assert.equal(removed.ok, true);
  assert.equal(manager.findById(103), null);
});

test('DataManager queryRecords filters and sorts without mutating internal order', () => {
  const manager = createDataManager();
  const cseDesc = manager.queryRecords({ department: 'CSE', sortBy: 'marks', sortOrder: 'desc' });
  assert.deepEqual(cseDesc.map((s) => s.id), [101, 104]);

  const fails = manager.queryRecords({ status: 'Fail' });
  assert.deepEqual(fails.map((s) => s.id), [103]);

  const bySearch = manager.queryRecords({ search: 'diya' });
  assert.deepEqual(bySearch.map((s) => s.id), [102]);
});

test('DataManager getStats computes aggregates and handles empty datasets', () => {
  const manager = createDataManager([
    { id: 1, name: 'One', department: 'CSE', marks: 80 },
    { id: 2, name: 'Two', department: 'CSE', marks: 30 }
  ]);
  const stats = manager.getStats();
  assert.equal(stats.total, 2);
  assert.equal(stats.average, 55);
  assert.equal(stats.highest.id, 1);
  assert.equal(stats.lowest.id, 2);
  assert.equal(stats.passRate, 50);
  assert.equal(stats.byDepartment.CSE.average, 55);

  manager.deleteRecord(1);
  manager.deleteRecord(2);
  const emptyStats = manager.getStats();
  assert.equal(emptyStats.total, 0);
  assert.equal(emptyStats.highest, null);

  manager.reset();
  assert.equal(manager.getAll().length, 2);
});

console.log(`\nAll ${passed} tests passed!`);
