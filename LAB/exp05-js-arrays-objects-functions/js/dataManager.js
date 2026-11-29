/**
 * Lab Experiment 05 - PBL Activity: Student Data Management Utility
 * Implements CRUD, search, filter, sort, validation, and analytics using Arrays, Objects, and Functions.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Exp05DataManager = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const PASS_MARK = 40;

  const DEFAULT_RECORDS = [
    { id: 101, name: 'Aarav Sharma', department: 'CSE', marks: 88 },
    { id: 102, name: 'Diya Patel', department: 'IT', marks: 94 },
    { id: 103, name: 'Rohan Verma', department: 'ECE', marks: 36 },
    { id: 104, name: 'Meera Nair', department: 'CSE', marks: 76 },
    { id: 105, name: 'Kabir Mehta', department: 'IT', marks: 62 },
    { id: 106, name: 'Ananya Iyer', department: 'AI&DS', marks: 91 }
  ];

  function computeGrade(marks) {
    if (marks >= 90) return 'A+';
    if (marks >= 75) return 'A';
    if (marks >= 60) return 'B';
    if (marks >= PASS_MARK) return 'C';
    return 'F';
  }

  function enrichRecord(record) {
    return {
      ...record,
      grade: computeGrade(record.marks),
      status: record.marks >= PASS_MARK ? 'Pass' : 'Fail'
    };
  }

  function parseValidMarks(marks) {
    if (marks === null || marks === undefined || (typeof marks === 'string' && marks.trim() === '')) {
      return { ok: false, error: 'Marks must be a number between 0 and 100.' };
    }
    const numericMarks = Number(marks);
    if (!Number.isFinite(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      return { ok: false, error: 'Marks must be a number between 0 and 100.' };
    }
    return { ok: true, value: Math.round(numericMarks * 100) / 100 };
  }

  function validateRecordInput({ id, name, department, marks }) {
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return { ok: false, error: 'Student ID must be a positive whole number.' };
    }

    const cleanName = typeof name === 'string' ? name.trim() : '';
    if (cleanName.length < 2) {
      return { ok: false, error: 'Name must contain at least 2 characters.' };
    }

    const cleanDept = typeof department === 'string' ? department.trim() : '';
    if (!cleanDept) {
      return { ok: false, error: 'Department is required.' };
    }

    const parsedMarks = parseValidMarks(marks);
    if (!parsedMarks.ok) return parsedMarks;

    return {
      ok: true,
      value: {
        id: numericId,
        name: cleanName,
        department: cleanDept,
        marks: parsedMarks.value
      }
    };
  }

  function createDataManager(seedRecords = DEFAULT_RECORDS) {
    const initialSnapshot = seedRecords.map((r) => ({ ...r }));
    let records = seedRecords.map((r) => ({ ...r }));

    function getAll() {
      return records.map(enrichRecord);
    }

    function findById(id) {
      const numericId = Number(id);
      const found = records.find((r) => r.id === numericId);
      return found ? enrichRecord(found) : null;
    }

    function addRecord(input) {
      const validation = validateRecordInput(input || {});
      if (!validation.ok) return validation;

      const exists = records.some((r) => r.id === validation.value.id);
      if (exists) {
        return { ok: false, error: `Student ID ${validation.value.id} already exists.` };
      }

      records = [...records, validation.value];
      return { ok: true, data: enrichRecord(validation.value) };
    }

    function updateMarks(id, newMarks) {
      const numericId = Number(id);
      const index = records.findIndex((r) => r.id === numericId);
      if (index === -1) {
        return { ok: false, error: `Student ID ${id} was not found.` };
      }

      const parsedMarks = parseValidMarks(newMarks);
      if (!parsedMarks.ok) return parsedMarks;

      const updated = {
        ...records[index],
        marks: parsedMarks.value
      };
      records = records.map((r, i) => (i === index ? updated : r));
      return { ok: true, data: enrichRecord(updated) };
    }

    function deleteRecord(id) {
      const numericId = Number(id);
      const target = records.find((r) => r.id === numericId);
      if (!target) {
        return { ok: false, error: `Student ID ${id} was not found.` };
      }
      records = records.filter((r) => r.id !== numericId);
      return { ok: true, data: enrichRecord(target) };
    }

    function queryRecords({
      search = '',
      department = 'ALL',
      status = 'ALL',
      sortBy = 'id',
      sortOrder = 'asc'
    } = {}) {
      const term = String(search).trim().toLowerCase();

      const filtered = records
        .map(enrichRecord)
        .filter((item) => {
          const matchesSearch =
            !term ||
            item.name.toLowerCase().includes(term) ||
            String(item.id).includes(term) ||
            item.department.toLowerCase().includes(term);

          const matchesDept = department === 'ALL' || item.department === department;
          const matchesStatus = status === 'ALL' || item.status.toUpperCase() === status.toUpperCase();
          return matchesSearch && matchesDept && matchesStatus;
        });

      const direction = sortOrder === 'desc' ? -1 : 1;
      return filtered.sort((a, b) => {
        if (sortBy === 'name') {
          return a.name.localeCompare(b.name) * direction;
        }
        if (sortBy === 'marks') {
          return (a.marks - b.marks) * direction;
        }
        return (a.id - b.id) * direction;
      });
    }

    function getDepartments() {
      return [...new Set(records.map((r) => r.department))].sort();
    }

    function getStats() {
      if (records.length === 0) {
        return {
          total: 0,
          average: 0,
          highest: null,
          lowest: null,
          passed: 0,
          failed: 0,
          passRate: 0,
          byDepartment: {}
        };
      }

      const enriched = records.map(enrichRecord);

      const aggregate = enriched.reduce(
        (acc, item) => {
          acc.sum += item.marks;
          if (!acc.highest || item.marks > acc.highest.marks) acc.highest = item;
          if (!acc.lowest || item.marks < acc.lowest.marks) acc.lowest = item;
          if (item.status === 'Pass') acc.passed += 1;
          else acc.failed += 1;

          if (!acc.byDepartment[item.department]) {
            acc.byDepartment[item.department] = { count: 0, sum: 0, average: 0 };
          }
          acc.byDepartment[item.department].count += 1;
          acc.byDepartment[item.department].sum += item.marks;
          return acc;
        },
        {
          sum: 0,
          highest: null,
          lowest: null,
          passed: 0,
          failed: 0,
          byDepartment: {}
        }
      );

      Object.keys(aggregate.byDepartment).forEach((dept) => {
        const entry = aggregate.byDepartment[dept];
        entry.average = Number((entry.sum / entry.count).toFixed(2));
        delete entry.sum;
      });

      const total = enriched.length;
      return {
        total,
        average: Number((aggregate.sum / total).toFixed(2)),
        highest: aggregate.highest,
        lowest: aggregate.lowest,
        passed: aggregate.passed,
        failed: aggregate.failed,
        passRate: Number(((aggregate.passed / total) * 100).toFixed(1)),
        byDepartment: aggregate.byDepartment
      };
    }

    function reset() {
      records = initialSnapshot.map((r) => ({ ...r }));
      return getAll();
    }

    return {
      getAll,
      findById,
      addRecord,
      updateMarks,
      deleteRecord,
      queryRecords,
      getDepartments,
      getStats,
      reset
    };
  }

  return {
    PASS_MARK,
    DEFAULT_RECORDS,
    computeGrade,
    createDataManager
  };
});

if (typeof require === 'function' && require.main === module) {
  const manager = module.exports.createDataManager();
  console.log('=== PBL Activity: Student Data Management Utility ===');
  console.log('Initial count:', manager.getAll().length);
  console.log('Add ID 107:', manager.addRecord({ id: 107, name: 'Vikram Rao', department: 'CSE', marks: 82 }));
  console.log('Update ID 103 marks to 58:', manager.updateMarks(103, 58));
  console.log('CSE Students (sorted by marks desc):', manager.queryRecords({ department: 'CSE', sortBy: 'marks', sortOrder: 'desc' }));
  console.log('Analytics:', manager.getStats());
}
