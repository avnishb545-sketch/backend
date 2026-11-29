(function () {
  const consoleOutput = document.getElementById('consoleOutput');
  const programButtons = document.querySelectorAll('[data-program]');

  function formatProgramOutput(title, result) {
    return [`=== ${title} ===`, ...result.logs].join('\n');
  }

  function renderProgram(key) {
    programButtons.forEach((btn) => {
      btn.classList.toggle('btn-primary', btn.dataset.program === key);
    });

    if (key === 'arrays') {
      consoleOutput.textContent = formatProgramOutput(
        'Program 1: JavaScript Arrays',
        window.Exp05Arrays.runArraysDemo()
      );
      return;
    }

    if (key === 'objects') {
      consoleOutput.textContent = formatProgramOutput(
        'Program 2: JavaScript Objects',
        window.Exp05Objects.runObjectsDemo()
      );
      return;
    }

    if (key === 'functions') {
      consoleOutput.textContent = formatProgramOutput(
        'Program 3: JavaScript Functions',
        window.Exp05Functions.runFunctionsDemo()
      );
      return;
    }

    consoleOutput.textContent = [
      formatProgramOutput('Program 1: JavaScript Arrays', window.Exp05Arrays.runArraysDemo()),
      '',
      formatProgramOutput('Program 2: JavaScript Objects', window.Exp05Objects.runObjectsDemo()),
      '',
      formatProgramOutput('Program 3: JavaScript Functions', window.Exp05Functions.runFunctionsDemo())
    ].join('\n');
  }

  programButtons.forEach((btn) => {
    btn.addEventListener('click', () => renderProgram(btn.dataset.program));
  });

  // --- PBL Activity: Data Management Utility UI ---
  const manager = window.Exp05DataManager.createDataManager();
  let editingId = null;

  const addForm = document.getElementById('addRecordForm');
  const feedbackBanner = document.getElementById('feedbackBanner');
  const searchInput = document.getElementById('searchInput');
  const deptFilter = document.getElementById('deptFilter');
  const statusFilter = document.getElementById('statusFilter');
  const sortBySelect = document.getElementById('sortBySelect');
  const sortOrderSelect = document.getElementById('sortOrderSelect');
  const resetBtn = document.getElementById('resetDataBtn');
  const recordsBody = document.getElementById('recordsBody');
  const deptBreakdown = document.getElementById('deptBreakdown');

  const kpiTotal = document.getElementById('kpiTotal');
  const kpiAverage = document.getElementById('kpiAverage');
  const kpiHighest = document.getElementById('kpiHighest');
  const kpiHighestSub = document.getElementById('kpiHighestSub');
  const kpiPassRate = document.getElementById('kpiPassRate');

  function showFeedback(message, isError = false) {
    feedbackBanner.textContent = message;
    feedbackBanner.className = `alert ${isError ? 'alert-error' : 'alert-success'}`;
  }

  function syncDepartmentOptions() {
    const previous = deptFilter.value;
    const departments = manager.getDepartments();
    deptFilter.innerHTML = '';

    const allOpt = document.createElement('option');
    allOpt.value = 'ALL';
    allOpt.textContent = 'All Departments';
    deptFilter.appendChild(allOpt);

    departments.forEach((dept) => {
      const opt = document.createElement('option');
      opt.value = dept;
      opt.textContent = dept;
      deptFilter.appendChild(opt);
    });

    deptFilter.value = departments.includes(previous) ? previous : 'ALL';
  }

  function renderStats() {
    const stats = manager.getStats();
    kpiTotal.textContent = String(stats.total);
    kpiAverage.textContent = stats.total ? `${stats.average}%` : '—';
    kpiHighest.textContent = stats.highest ? `${stats.highest.marks}` : '—';
    kpiHighestSub.textContent = stats.highest
      ? `${stats.highest.name} (${stats.highest.department})`
      : 'No records';
    kpiPassRate.textContent = stats.total ? `${stats.passRate}%` : '—';

    deptBreakdown.innerHTML = '';
    const deptEntries = Object.entries(stats.byDepartment);
    if (deptEntries.length === 0) {
      const span = document.createElement('span');
      span.className = 'kpi-sub';
      span.textContent = 'No department analytics available.';
      deptBreakdown.appendChild(span);
      return;
    }

    deptEntries.forEach(([dept, info]) => {
      const pill = document.createElement('span');
      pill.className = 'dept-pill';
      pill.textContent = `${dept}: ${info.count} student(s), Avg ${info.average}`;
      deptBreakdown.appendChild(pill);
    });
  }

  function createCell(text) {
    const td = document.createElement('td');
    td.textContent = text;
    return td;
  }

  function renderTable() {
    const rows = manager.queryRecords({
      search: searchInput.value,
      department: deptFilter.value,
      status: statusFilter.value,
      sortBy: sortBySelect.value,
      sortOrder: sortOrderSelect.value
    });

    recordsBody.innerHTML = '';

    if (rows.length === 0) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 7;
      td.className = 'empty-state';
      td.textContent = 'No matching student records found.';
      tr.appendChild(td);
      recordsBody.appendChild(tr);
      return;
    }

    rows.forEach((student) => {
      const tr = document.createElement('tr');
      tr.appendChild(createCell(String(student.id)));
      tr.appendChild(createCell(student.name));
      tr.appendChild(createCell(student.department));

      const marksTd = document.createElement('td');
      if (editingId === student.id) {
        const input = document.createElement('input');
        input.type = 'number';
        input.min = '0';
        input.max = '100';
        input.step = '0.5';
        input.value = String(student.marks);
        input.className = 'inline-marks-input';
        input.setAttribute('aria-label', `Edit marks for ${student.name}`);
        input.id = `edit-marks-${student.id}`;
        marksTd.appendChild(input);
      } else {
        marksTd.textContent = String(student.marks);
      }
      tr.appendChild(marksTd);

      tr.appendChild(createCell(student.grade));

      const statusTd = document.createElement('td');
      const badge = document.createElement('span');
      badge.className = `badge ${student.status === 'Pass' ? 'badge-pass' : 'badge-fail'}`;
      badge.textContent = student.status;
      statusTd.appendChild(badge);
      tr.appendChild(statusTd);

      const actionTd = document.createElement('td');
      const actionBox = document.createElement('div');
      actionBox.className = 'inline-actions';

      if (editingId === student.id) {
        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.className = 'btn btn-primary btn-sm';
        saveBtn.textContent = 'Save';
        saveBtn.addEventListener('click', () => {
          const inputEl = document.getElementById(`edit-marks-${student.id}`);
          const res = manager.updateMarks(student.id, inputEl.value);
          if (!res.ok) {
            showFeedback(res.error, true);
            return;
          }
          editingId = null;
          showFeedback(`Updated marks for ${res.data.name} to ${res.data.marks}.`);
          refreshUI();
        });

        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'btn btn-sm';
        cancelBtn.textContent = 'Cancel';
        cancelBtn.addEventListener('click', () => {
          editingId = null;
          renderTable();
        });

        actionBox.appendChild(saveBtn);
        actionBox.appendChild(cancelBtn);
      } else {
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'btn btn-sm';
        editBtn.textContent = 'Edit Marks';
        editBtn.addEventListener('click', () => {
          editingId = student.id;
          renderTable();
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn btn-danger btn-sm';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => {
          const res = manager.deleteRecord(student.id);
          if (!res.ok) {
            showFeedback(res.error, true);
            return;
          }
          if (editingId === student.id) editingId = null;
          showFeedback(`Deleted record #${res.data.id} (${res.data.name}).`);
          refreshUI();
        });

        actionBox.appendChild(editBtn);
        actionBox.appendChild(deleteBtn);
      }

      actionTd.appendChild(actionBox);
      tr.appendChild(actionTd);
      recordsBody.appendChild(tr);
    });
  }

  function refreshUI() {
    syncDepartmentOptions();
    renderStats();
    renderTable();
  }

  addForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const res = manager.addRecord({
      id: document.getElementById('studentId').value,
      name: document.getElementById('studentName').value,
      department: document.getElementById('studentDept').value,
      marks: document.getElementById('studentMarks').value
    });

    if (!res.ok) {
      showFeedback(res.error, true);
      return;
    }

    addForm.reset();
    showFeedback(`Added ${res.data.name} (ID: ${res.data.id}, Grade: ${res.data.grade}).`);
    refreshUI();
  });

  [searchInput, deptFilter, statusFilter, sortBySelect, sortOrderSelect].forEach((control) => {
    const eventName = control.tagName === 'INPUT' ? 'input' : 'change';
    control.addEventListener(eventName, renderTable);
  });

  resetBtn.addEventListener('click', () => {
    editingId = null;
    manager.reset();
    searchInput.value = '';
    deptFilter.value = 'ALL';
    statusFilter.value = 'ALL';
    sortBySelect.value = 'id';
    sortOrderSelect.value = 'asc';
    showFeedback('Sample dataset restored.');
    refreshUI();
  });

  // Initial render
  renderProgram('arrays');
  refreshUI();
})();
