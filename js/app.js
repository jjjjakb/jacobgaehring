/* UI layer: wires the DOM to TaskStore. Loaded after js/store.js. */
(function () {
  "use strict";

  var THEME_KEY = "tasktracker.theme";

  var store = new window.TaskStore.TaskStore({ storage: window.localStorage });

  var form = document.getElementById("task-form");
  var input = document.getElementById("new-task");
  var list = document.getElementById("task-list");
  var emptyState = document.getElementById("empty-state");
  var emptyMessage = document.getElementById("empty-message");
  var itemsLeft = document.getElementById("items-left");
  var clearCompletedBtn = document.getElementById("clear-completed");
  var themeToggle = document.getElementById("theme-toggle");
  var filterButtons = Array.prototype.slice.call(
    document.querySelectorAll("[data-filter]")
  );
  var template = document.getElementById("task-template");

  /* ---------- theme ---------- */

  function applyTheme(theme, persist) {
    var resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = resolved;
    themeToggle.setAttribute("aria-pressed", String(resolved === "dark"));
    themeToggle.setAttribute(
      "aria-label",
      resolved === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
    themeToggle.querySelector(".theme-icon").textContent =
      resolved === "dark" ? "☀️" : "🌙";
    if (persist) {
      try {
        window.localStorage.setItem(THEME_KEY, resolved);
      } catch (err) {
        /* private mode — theme just won't persist */
      }
    }
  }

  function initTheme() {
    var saved = null;
    try {
      saved = window.localStorage.getItem(THEME_KEY);
    } catch (err) {
      saved = null;
    }
    if (saved === "light" || saved === "dark") {
      applyTheme(saved, false);
      return;
    }
    var prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light", false);
  }

  /* ---------- rendering ---------- */

  var EMPTY_MESSAGES = {
    all: "No tasks yet. Add your first task above to get started.",
    active: "No active tasks. Enjoy the calm, or add something new.",
    completed: "Nothing completed yet. Check a task off to see it here.",
  };

  function render() {
    var visible = store.getFilteredTasks();
    var counts = store.getCounts();

    list.textContent = "";
    visible.forEach(function (task) {
      list.appendChild(buildTaskNode(task));
    });

    emptyState.hidden = visible.length !== 0;
    emptyMessage.textContent = EMPTY_MESSAGES[store.filter] || EMPTY_MESSAGES.all;

    itemsLeft.textContent =
      counts.active + (counts.active === 1 ? " item left" : " items left");
    clearCompletedBtn.hidden = counts.completed === 0;
    clearCompletedBtn.textContent =
      "Clear completed (" + counts.completed + ")";

    filterButtons.forEach(function (btn) {
      var isActive = btn.dataset.filter === store.filter;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function buildTaskNode(task) {
    var node = template.content.firstElementChild.cloneNode(true);
    node.dataset.id = task.id;

    var checkbox = node.querySelector(".task-toggle");
    checkbox.checked = task.completed;
    checkbox.setAttribute(
      "aria-label",
      (task.completed ? "Mark as active: " : "Mark as completed: ") + task.title
    );

    var title = node.querySelector(".task-title");
    title.textContent = task.title;
    node.classList.toggle("is-completed", task.completed);

    var editInput = node.querySelector(".task-edit-input");
    editInput.value = task.title;

    return node;
  }

  /* ---------- inline editing ---------- */

  function startEditing(item) {
    var task = findTask(item);
    if (!task) return;
    var editInput = item.querySelector(".task-edit-input");
    editInput.value = task.title;
    item.classList.add("is-editing");
    editInput.focus();
    editInput.setSelectionRange(editInput.value.length, editInput.value.length);
  }

  function commitEditing(item) {
    if (!item.classList.contains("is-editing")) return;
    var task = findTask(item);
    item.classList.remove("is-editing");
    if (!task) return;
    var next = item.querySelector(".task-edit-input").value.trim();
    if (next && next !== task.title) {
      store.editTask(task.id, next);
    } else {
      render();
    }
  }

  function cancelEditing(item) {
    item.classList.remove("is-editing");
    render();
  }

  function findTask(item) {
    var id = item.dataset.id;
    var tasks = store.getTasks();
    for (var i = 0; i < tasks.length; i++) {
      if (tasks[i].id === id) return tasks[i];
    }
    return null;
  }

  /* ---------- events ---------- */

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var task = store.addTask(input.value);
    if (task) {
      input.value = "";
      input.focus();
    }
  });

  list.addEventListener("click", function (event) {
    var item = event.target.closest(".task-item");
    if (!item) return;
    if (event.target.closest(".task-delete")) {
      store.deleteTask(item.dataset.id);
      return;
    }
    if (event.target.closest(".task-edit")) {
      startEditing(item);
      return;
    }
    if (event.target.classList.contains("task-toggle")) {
      store.toggleTask(item.dataset.id);
    }
  });

  list.addEventListener("dblclick", function (event) {
    if (event.target.classList.contains("task-title")) {
      startEditing(event.target.closest(".task-item"));
    }
  });

  list.addEventListener("keydown", function (event) {
    var item = event.target.closest(".task-item");
    if (!item || !event.target.classList.contains("task-edit-input")) return;
    if (event.key === "Enter") {
      event.preventDefault();
      commitEditing(item);
    } else if (event.key === "Escape") {
      cancelEditing(item);
    }
  });

  list.addEventListener(
    "blur",
    function (event) {
      if (event.target.classList.contains("task-edit-input")) {
        commitEditing(event.target.closest(".task-item"));
      }
    },
    true
  );

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      store.setFilter(btn.dataset.filter);
    });
  });

  clearCompletedBtn.addEventListener("click", function () {
    store.clearCompleted();
  });

  themeToggle.addEventListener("click", function () {
    var next =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next, true);
  });

  /* ---------- boot ---------- */

  initTheme();
  store.subscribe(render);
  render();
})();
