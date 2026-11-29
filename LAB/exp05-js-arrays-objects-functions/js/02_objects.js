/**
 * Lab Experiment 05 - Program 2: JavaScript Objects
 * Demonstrates object literals, nested objects, methods with `this`,
 * Object.keys/values/entries, destructuring, optional chaining, and spread cloning.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Exp05Objects = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function runObjectsDemo() {
    const logs = [];
    const log = (title, value) => {
      const formatted = typeof value === 'string' ? value : JSON.stringify(value);
      logs.push(`${title}: ${formatted}`);
    };

    // 1. Object literal with nested object and method using `this`
    const student = {
      id: 'CS101',
      name: 'Aarav Sharma',
      semester: 4,
      contact: {
        email: 'aarav@college.edu',
        city: 'Pune'
      },
      subjects: ['Web Tech', 'DBMS', 'OS'],
      getSummary() {
        return `${this.name} (${this.id}) - Sem ${this.semester} [${this.subjects.length} subjects]`;
      }
    };

    log('Student summary method', student.getSummary());
    log('Dot & bracket access', `${student.contact.email} | ${student['semester']}`);

    // 2. Dynamic / computed property keys
    const metricKey = 'attendancePct';
    const dynamicRecord = {
      id: student.id,
      [metricKey]: 92.5
    };
    log('Computed property key', dynamicRecord);

    // 3. Object inspection: keys, values, entries
    log('Object.keys(dynamicRecord)', Object.keys(dynamicRecord));
    log('Object.values(dynamicRecord)', Object.values(dynamicRecord));
    log('Object.entries(contact)', Object.entries(student.contact));

    // 4. Object destructuring with renaming and default value
    const {
      name: studentName,
      contact: { city },
      scholarship = 'Merit-None'
    } = student;
    log('Destructured fields', { studentName, city, scholarship });

    // 5. Optional chaining & nullish coalescing for safe nested lookups
    const guardianPhone = student.guardian?.phone ?? 'Not Provided';
    log('Safe nested lookup (?. and ??)', guardianPhone);

    // 6. Immutable object update using spread operator
    const promotedStudent = {
      ...student,
      semester: student.semester + 1,
      contact: {
        ...student.contact,
        city: 'Bengaluru'
      }
    };
    log('Original semester & city', { semester: student.semester, city: student.contact.city });
    log('Updated copy semester & city', {
      semester: promotedStudent.semester,
      city: promotedStudent.contact.city
    });

    return {
      logs,
      summary: {
        id: student.id,
        originalSemester: student.semester,
        promotedSemester: promotedStudent.semester,
        guardianPhone
      }
    };
  }

  return { runObjectsDemo };
});

if (typeof require === 'function' && require.main === module) {
  const { logs } = module.exports.runObjectsDemo();
  console.log('=== Program 2: JavaScript Objects ===');
  logs.forEach((line) => console.log(line));
}
