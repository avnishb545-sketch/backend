// Run this function after the HTML document has been parsed.
document.addEventListener("DOMContentLoaded", function () {
  // Focus the task-title input on the Add Task page to speed up data entry.
  const titleInput = document.querySelector("#title");
  if (titleInput) {
    titleInput.focus();
  }

  // Confirm delete actions before submitting POST delete forms.
  document.querySelectorAll("form[data-confirm]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      const message = form.getAttribute("data-confirm");
      if (message && !window.confirm(message)) {
        event.preventDefault();
      }
    });
  });

  console.log("Task Tracker JavaScript loaded.");
});
