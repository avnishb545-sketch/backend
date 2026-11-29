const assert = require('node:assert/strict');

const { Animal, Dog, fetchData, runES6Demo } = require('./js/es6Demos');
const {
  Task,
  createTaskList,
  toggleTaskById,
  deleteTaskById,
  filterTasks
} = require('./todo/todoLogic');

async function runTests() {
  let passed = 0;
  async function test(name, fn) {
    await fn();
    passed += 1;
    console.log(`PASS: ${name}`);
  }

  await test('ES6 classes Animal & Dog inheritance and static methods work', async () => {
    const dog = new Dog('Rex');
    assert.equal(dog.speak(), 'Rex says Woof');
    assert.equal(dog.fetch(), 'Rex is fetching the ball.');
    assert.equal(Animal.info(), 'Animals are living beings.');
  });

  await test('ES6 async/await and runES6Demo cover all 3.1-3.10 outputs', async () => {
    const resolved = await fetchData(10);
    assert.equal(resolved, 'Data loaded via Promise/Async-Await');

    const demo = await runES6Demo({ delayMs: 10 });
    assert.ok(Array.isArray(demo.logs) && demo.logs.length >= 8);
    assert.equal(demo.summary.sum, 10);
    assert.equal(demo.summary.product, 20);
    assert.equal(demo.summary.dogSpeak, 'Rex says Woof');
  });

  await test('ES6 Module (js/math.js) exports PI, add, and default multiply', async () => {
    const mathMod = await import('./js/math.js');
    assert.equal(mathMod.PI, 3.14159);
    assert.equal(mathMod.add(2, 3), 5);
    assert.equal(mathMod.default(4, 5), 20);
  });

  await test('To-Do Task & state helpers handle rapid unique IDs, toggle, filter, and delete', async () => {
    let tasks = [];
    const emptyRes = createTaskList(tasks, '   ');
    assert.equal(emptyRes.ok, false);

    const r1 = createTaskList(tasks, 'Learn ES6');
    assert.equal(r1.ok, true);
    tasks = r1.tasks;

    const r2 = createTaskList(tasks, 'Build DOM App');
    assert.equal(r2.ok, true);
    tasks = r2.tasks;

    assert.equal(tasks.length, 2);
    assert.ok(tasks[0] instanceof Task);
    assert.notEqual(tasks[0].id, tasks[1].id);

    tasks = toggleTaskById(tasks, tasks[0].id);
    assert.equal(tasks[0].completed, true);
    assert.equal(filterTasks(tasks, 'active').length, 1);
    assert.equal(filterTasks(tasks, 'completed').length, 1);

    tasks = deleteTaskById(tasks, tasks[0].id);
    assert.equal(tasks.length, 1);
    assert.equal(tasks[0].title, 'Build DOM App');
  });

  console.log(`\nAll ${passed} tests passed!`);
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
