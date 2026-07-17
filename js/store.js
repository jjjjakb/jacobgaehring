/* TaskStore — framework-free state container for the task tracker.
 * Exposed as `window.TaskStore` in the browser and `module.exports` under Node
 * so the same file powers the UI and the automated tests.
 */
(function (global) {
  "use strict";

  var STORAGE_KEY = "tasktracker.tasks.v1";
  var FILTERS = ["all", "active", "completed"];

  function defaultIdGenerator() {
    return (
      Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10)
    );
  }

  function normalizeTitle(title) {
    return typeof title === "string" ? title.trim() : "";
  }

  function normalizeTask(raw) {
    if (!raw || typeof raw !== "object") return null;
    var title = normalizeTitle(raw.title);
    if (!title) return null;
    return {
      id: typeof raw.id === "string" && raw.id ? raw.id : defaultIdGenerator(),
      title: title,
      completed: raw.completed === true,
      createdAt:
        typeof raw.createdAt === "number" && isFinite(raw.createdAt)
          ? raw.createdAt
          : Date.now(),
    };
  }

  function TaskStore(options) {
    options = options || {};
    this.storage = options.storage || null;
    this._idGenerator = options.idGenerator || defaultIdGenerator;
    this._listeners = [];
    this.tasks = [];
    this.filter = "all";
    this.load();
  }

  TaskStore.STORAGE_KEY = STORAGE_KEY;
  TaskStore.FILTERS = FILTERS;

  TaskStore.prototype.subscribe = function (listener) {
    if (typeof listener !== "function") {
      throw new TypeError("listener must be a function");
    }
    this._listeners.push(listener);
    var self = this;
    return function unsubscribe() {
      var index = self._listeners.indexOf(listener);
      if (index !== -1) self._listeners.splice(index, 1);
    };
  };

  TaskStore.prototype._emit = function () {
    this._listeners.forEach(function (listener) {
      listener();
    });
  };

  TaskStore.prototype._changed = function () {
    this.save();
    this._emit();
  };

  TaskStore.prototype.load = function () {
    if (!this.storage) {
      this.tasks = [];
      return this.getTasks();
    }
    var raw = null;
    try {
      raw = this.storage.getItem(STORAGE_KEY);
    } catch (err) {
      raw = null;
    }
    if (!raw) {
      this.tasks = [];
      return this.getTasks();
    }
    var parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      this.tasks = [];
      return this.getTasks();
    }
    var list = Array.isArray(parsed) ? parsed : parsed && parsed.tasks;
    if (!Array.isArray(list)) {
      this.tasks = [];
      return this.getTasks();
    }
    var seen = {};
    this.tasks = list.reduce(function (acc, item) {
      var task = normalizeTask(item);
      if (task && !seen[task.id]) {
        seen[task.id] = true;
        acc.push(task);
      }
      return acc;
    }, []);
    return this.getTasks();
  };

  TaskStore.prototype.save = function () {
    if (!this.storage) return;
    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(this.tasks));
    } catch (err) {
      /* storage full or unavailable — keep in-memory state */
    }
  };

  TaskStore.prototype.addTask = function (title) {
    title = normalizeTitle(title);
    if (!title) return null;
    var task = {
      id: this._idGenerator(),
      title: title,
      completed: false,
      createdAt: Date.now(),
    };
    this.tasks.push(task);
    this._changed();
    return task;
  };

  TaskStore.prototype._find = function (id) {
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].id === id) return this.tasks[i];
    }
    return null;
  };

  TaskStore.prototype.toggleTask = function (id) {
    var task = this._find(id);
    if (!task) return null;
    task.completed = !task.completed;
    this._changed();
    return task;
  };

  TaskStore.prototype.editTask = function (id, title) {
    var task = this._find(id);
    if (!task) return null;
    title = normalizeTitle(title);
    if (!title) return null;
    task.title = title;
    this._changed();
    return task;
  };

  TaskStore.prototype.deleteTask = function (id) {
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].id === id) {
        var removed = this.tasks.splice(i, 1)[0];
        this._changed();
        return removed;
      }
    }
    return null;
  };

  TaskStore.prototype.clearCompleted = function () {
    var before = this.tasks.length;
    this.tasks = this.tasks.filter(function (task) {
      return !task.completed;
    });
    var removed = before - this.tasks.length;
    if (removed > 0) this._changed();
    return removed;
  };

  TaskStore.prototype.setFilter = function (filter) {
    if (FILTERS.indexOf(filter) === -1) {
      throw new Error(
        'Invalid filter "' + filter + '". Expected one of: ' + FILTERS.join(", ")
      );
    }
    if (filter !== this.filter) {
      this.filter = filter;
      this._emit();
    }
    return this.filter;
  };

  TaskStore.prototype.getFilteredTasks = function (filter) {
    filter = filter || this.filter;
    if (filter === "active") {
      return this.tasks.filter(function (task) {
        return !task.completed;
      });
    }
    if (filter === "completed") {
      return this.tasks.filter(function (task) {
        return task.completed;
      });
    }
    return this.getTasks();
  };

  TaskStore.prototype.getTasks = function () {
    return this.tasks.slice();
  };

  TaskStore.prototype.getCounts = function () {
    var completed = 0;
    this.tasks.forEach(function (task) {
      if (task.completed) completed++;
    });
    return {
      total: this.tasks.length,
      completed: completed,
      active: this.tasks.length - completed,
    };
  };

  var api = { TaskStore: TaskStore, STORAGE_KEY: STORAGE_KEY, FILTERS: FILTERS };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  global.TaskStore = api;
})(typeof window !== "undefined" ? window : globalThis);
