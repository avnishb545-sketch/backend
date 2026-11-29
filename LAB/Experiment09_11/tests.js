const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { createAppServer } = require('./server');

async function runTests() {
  let passed = 0;
  async function test(name, fn) {
    await fn();
    passed += 1;
    console.log(`PASS: ${name}`);
  }

  await test('students.json contains 5 student records with Task 1 fields (email, semester)', async () => {
    const raw = await fs.readFile(path.join(__dirname, 'students.json'), 'utf8');
    const data = JSON.parse(raw);
    assert.equal(data.students.length, 5);
    data.students.forEach((s) => {
      assert.ok(s.id && s.name && s.course && s.email && s.semester);
    });
  });

  await test('students.xml contains matching 5 <student> elements with email & semester', async () => {
    const xml = await fs.readFile(path.join(__dirname, 'students.xml'), 'utf8');
    const studentMatches = xml.match(/<student\s+id="\d+">/g) || [];
    const emailMatches = xml.match(/<email>[^<]+<\/email>/g) || [];
    const semMatches = xml.match(/<semester>\d+<\/semester>/g) || [];
    assert.equal(studentMatches.length, 5);
    assert.equal(emailMatches.length, 5);
    assert.equal(semMatches.length, 5);
  });

  await test('courses.json contains 5 courses for Task 4', async () => {
    const raw = await fs.readFile(path.join(__dirname, 'courses.json'), 'utf8');
    const data = JSON.parse(raw);
    assert.equal(data.courses.length, 5);
    data.courses.forEach((c) => {
      assert.ok(c.code && c.title && c.department && c.credits && c.semester && c.instructor);
    });
  });

  await test('Node HTTP server serves static files, XML/JSON, /api/students, /api/courses, and 404', async () => {
    const server = createAppServer();
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    const baseUrl = `http://127.0.0.1:${port}`;

    try {
      const homeRes = await fetch(`${baseUrl}/`);
      assert.equal(homeRes.status, 200);
      assert.match(homeRes.headers.get('content-type'), /text\/html/);

      const xmlRes = await fetch(`${baseUrl}/students.xml`);
      assert.equal(xmlRes.status, 200);
      assert.match(xmlRes.headers.get('content-type'), /application\/xml/);

      const apiStudentsRes = await fetch(`${baseUrl}/api/students`);
      assert.equal(apiStudentsRes.status, 200);
      const apiStudents = await apiStudentsRes.json();
      assert.equal(apiStudents.source, 'node-http-api');
      assert.equal(apiStudents.students.length, 5);

      const apiCoursesRes = await fetch(`${baseUrl}/api/courses`);
      assert.equal(apiCoursesRes.status, 200);
      const apiCourses = await apiCoursesRes.json();
      assert.equal(apiCourses.courses.length, 5);

      const missingRes = await fetch(`${baseUrl}/missing-students.json`);
      assert.equal(missingRes.status, 404);
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  console.log(`\nAll ${passed} tests passed!`);
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
