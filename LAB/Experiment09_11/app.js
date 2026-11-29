const tableBody = document.querySelector('#studentTable');
const statusMessage = document.querySelector('#status');
const requestMeta = document.querySelector('#requestMeta');
const searchInput = document.querySelector('#searchInput');
const courseSelect = document.querySelector('#courseSelect');
const courseTableBody = document.querySelector('#courseTable');
const courseStatus = document.querySelector('#courseStatus');

// In-memory state for client-side search & filtering (Tasks 2 & 3)
let loadedStudents = [];

function setStatus(message, type = 'neutral') {
  statusMessage.textContent = message;
  statusMessage.className = 'status-banner';
  if (type === 'success') statusMessage.classList.add('success');
  if (type === 'error') statusMessage.classList.add('error');
}

function updateRequestMeta({ method, url, format, status, count, durationMs }) {
  requestMeta.textContent = `Last Request → Method: ${method} | URL: ${url} | Format: ${format} | HTTP Status: ${status} | Records: ${count} | Time: ${durationMs} ms`;
}

// Build table rows safely using textContent (never innerHTML with external data).
function displayStudents(students) {
  tableBody.replaceChildren();

  if (!students || students.length === 0) {
    const emptyRow = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 5;
    cell.className = 'empty-cell';
    cell.textContent = 'No matching student records found.';
    emptyRow.appendChild(cell);
    tableBody.appendChild(emptyRow);
    return;
  }

  students.forEach((student) => {
    const row = document.createElement('tr');
    [student.id, student.name, student.course, student.email, student.semester].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value !== undefined && value !== null ? String(value) : '';
      row.appendChild(cell);
    });
    tableBody.appendChild(row);
  });
}

function populateCourseOptions(students) {
  const previous = courseSelect.value;
  const uniqueCourses = [...new Set(students.map((s) => s.course))].sort();
  courseSelect.replaceChildren();

  const allOption = document.createElement('option');
  allOption.value = 'ALL';
  allOption.textContent = 'All Courses';
  courseSelect.appendChild(allOption);

  uniqueCourses.forEach((course) => {
    const opt = document.createElement('option');
    opt.value = course;
    opt.textContent = course;
    courseSelect.appendChild(opt);
  });

  courseSelect.value = uniqueCourses.includes(previous) ? previous : 'ALL';
}

function applyClientFilters() {
  if (loadedStudents.length === 0) return [];
  const query = searchInput.value.trim().toLowerCase();
  const selectedCourse = courseSelect.value;

  const filtered = loadedStudents.filter((student) => {
    const matchesCourse = selectedCourse === 'ALL' || student.course === selectedCourse;
    const matchesQuery =
      !query ||
      String(student.name).toLowerCase().includes(query) ||
      String(student.id).toLowerCase().includes(query) ||
      String(student.course).toLowerCase().includes(query) ||
      String(student.email).toLowerCase().includes(query);
    return matchesCourse && matchesQuery;
  });

  displayStudents(filtered);
  return filtered;
}

// Part C: Fetch API JSON Loader
async function fetchJsonStudents(url, label = 'Fetch API') {
  const start = performance.now();
  setStatus(`Loading JSON data from ${url}...`);

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status} (${response.statusText || 'Not Found'})`);
    }

    const data = await response.json();
    const students = Array.isArray(data.students) ? data.students : [];
    loadedStudents = students;
    searchInput.value = '';
    populateCourseOptions(students);
    displayStudents(students);

    const durationMs = Math.round(performance.now() - start);
    setStatus(`JSON data loaded successfully via ${label} (${students.length} records).`, 'success');
    updateRequestMeta({
      method: `GET (${label})`,
      url,
      format: 'JSON',
      status: response.status,
      count: students.length,
      durationMs
    });
  } catch (error) {
    const durationMs = Math.round(performance.now() - start);
    const hint =
      url.startsWith('/api/')
        ? ' — Run "node server.js" and open http://localhost:3000 to test the backend API.'
        : '';
    setStatus(`Error: ${error.message}${hint}`, 'error');
    updateRequestMeta({
      method: `GET (${label})`,
      url,
      format: 'JSON',
      status: 'Failed',
      count: 0,
      durationMs
    });
  }
}

document.querySelector('#loadJsonFetch').addEventListener('click', () => {
  fetchJsonStudents('students.json', 'Fetch API');
});

// Task 5: Backend API Endpoint (/api/students)
document.querySelector('#loadBackendApi').addEventListener('click', () => {
  fetchJsonStudents('/api/students', 'Backend API');
});

// Part F: Deliberate 404 Error Test
document.querySelector('#testErrorBtn').addEventListener('click', () => {
  fetchJsonStudents('missing-students.json', 'Error Demo');
});

// Part D: Fetch API + DOMParser XML Loader
document.querySelector('#loadXml').addEventListener('click', async () => {
  const start = performance.now();
  setStatus('Loading XML data from students.xml...');

  try {
    const response = await fetch('students.xml');
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const xmlText = await response.text();
    const xmlDocument = new DOMParser().parseFromString(xmlText, 'application/xml');

    if (xmlDocument.querySelector('parsererror')) {
      throw new Error('The XML document is malformed.');
    }

    const students = Array.from(xmlDocument.querySelectorAll('student')).map((student) => ({
      id: student.getAttribute('id') || '',
      name: student.querySelector('name')?.textContent ?? '',
      course: student.querySelector('course')?.textContent ?? '',
      email: student.querySelector('email')?.textContent ?? '',
      semester: student.querySelector('semester')?.textContent ?? ''
    }));

    loadedStudents = students;
    searchInput.value = '';
    populateCourseOptions(students);
    displayStudents(students);

    const durationMs = Math.round(performance.now() - start);
    setStatus(`XML data loaded and parsed with DOMParser (${students.length} records).`, 'success');
    updateRequestMeta({
      method: 'GET (Fetch + DOMParser)',
      url: 'students.xml',
      format: 'XML',
      status: response.status,
      count: students.length,
      durationMs
    });
  } catch (error) {
    const durationMs = Math.round(performance.now() - start);
    setStatus(`Error: ${error.message}`, 'error');
    updateRequestMeta({
      method: 'GET (Fetch + DOMParser)',
      url: 'students.xml',
      format: 'XML',
      status: 'Failed',
      count: 0,
      durationMs
    });
  }
});

// Task 2: Live Client-Side Search (no extra HTTP request)
searchInput.addEventListener('input', () => {
  if (loadedStudents.length === 0) return;
  const filtered = applyClientFilters();
  setStatus(`Showing ${filtered.length} of ${loadedStudents.length} loaded records (filtered locally).`);
});

// Task 3 (Native JS): Filter by selected course
document.querySelector('#filterNativeBtn').addEventListener('click', () => {
  if (loadedStudents.length === 0) {
    setStatus('Please load student data first before filtering.', 'error');
    return;
  }
  const filtered = applyClientFilters();
  setStatus(`Native JS filter applied (${courseSelect.value}): ${filtered.length} record(s) displayed.`, 'success');
});

// Part E & Task 3 (jQuery): jQuery AJAX + jQuery DOM Manipulation
if (typeof window.jQuery !== 'undefined') {
  const $ = window.jQuery;

  $('#loadJsonJquery').on('click', function () {
    const start = performance.now();
    $('#status')
      .removeClass('success error')
      .text('Loading JSON data using jQuery $.ajax()...');

    $.ajax({
      url: 'students.json',
      method: 'GET',
      dataType: 'json',
      success: function (data, _textStatus, xhr) {
        const students = Array.isArray(data.students) ? data.students : [];
        loadedStudents = students;
        $('#searchInput').val('');
        populateCourseOptions(students);
        displayStudents(students);

        const durationMs = Math.round(performance.now() - start);
        $('#status')
          .removeClass('error')
          .addClass('success')
          .text(`JSON data loaded using jQuery $.ajax() (${students.length} records).`);
        updateRequestMeta({
          method: 'GET (jQuery $.ajax)',
          url: 'students.json',
          format: 'JSON',
          status: xhr.status,
          count: students.length,
          durationMs
        });
      },
      error: function (xhr, status, error) {
        const durationMs = Math.round(performance.now() - start);
        $('#status')
          .removeClass('success')
          .addClass('error')
          .text(`jQuery AJAX request failed: ${error || status}`);
        updateRequestMeta({
          method: 'GET (jQuery $.ajax)',
          url: 'students.json',
          format: 'JSON',
          status: xhr.status || 'Failed',
          count: 0,
          durationMs
        });
      }
    });
  });

  // Task 3 (jQuery version): Filter loaded records by selected course
  $('#filterJqueryBtn').on('click', function () {
    if (loadedStudents.length === 0) {
      $('#status')
        .removeClass('success')
        .addClass('error')
        .text('Please load student data first before filtering.');
      return;
    }
    const filtered = applyClientFilters();
    const chosen = $('#courseSelect').val();
    $('#status')
      .removeClass('error')
      .addClass('success')
      .text(`jQuery filter applied (${chosen}): ${filtered.length} record(s) displayed.`);
  });
} else {
  document.querySelector('#loadJsonJquery').addEventListener('click', () => {
    setStatus('jQuery CDN could not be loaded (check internet connection). Use "Load JSON (Fetch API)".', 'error');
  });
  document.querySelector('#filterJqueryBtn').addEventListener('click', () => {
    setStatus('jQuery CDN is unavailable offline. Use "Filter (Native JS)" instead.', 'error');
  });
}

// Task 4: Course Directory via AJAX
function displayCourses(courses) {
  courseTableBody.replaceChildren();
  courses.forEach((course) => {
    const row = document.createElement('tr');
    [course.code, course.title, course.department, course.credits, course.semester, course.instructor].forEach((val) => {
      const cell = document.createElement('td');
      cell.textContent = String(val);
      row.appendChild(cell);
    });
    courseTableBody.appendChild(row);
  });
}

document.querySelector('#loadCoursesBtn').addEventListener('click', async () => {
  courseStatus.textContent = 'Loading courses from courses.json...';
  try {
    const response = await fetch('courses.json');
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const data = await response.json();
    const courses = Array.isArray(data.courses) ? data.courses : [];
    displayCourses(courses);
    courseStatus.textContent = `Loaded ${courses.length} courses asynchronously from courses.json.`;
  } catch (error) {
    courseStatus.textContent = `Error loading courses: ${error.message}`;
  }
});
