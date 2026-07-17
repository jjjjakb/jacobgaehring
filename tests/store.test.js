"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");

const { TaskStore, STORAGE_KEY, FILTERS } = require("../js/store.js");

/* In-memory stand-in for the Web Storage API — exercises the real code
 * paths (getItem/setItem, JSON round-trip) without a browser. */
function createStorage() {
  const map = new Map();
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
    clear: () => map.clear(),
    get size() {
      return map.size;
    },
  };
}

function makeStore() {
  let seq = 0;
  const storage = createStorage();
  const store = new TaskStore({
    storage,
    idGenerator: () => `task-${++seq}`,
  });
  return { store, storage };
}

/* ---------------- add ---------------- */

test("addTask appends an active task and returns it", () => {
  const { store } = makeStore();
  const task = store.addTask("Buy milk");

  assert.equal(task.title, "Buy milk");
  assert.equal(task.completed, false);
  assert.equal(task.id, "task-1");
  assert.equal(store.getTasks().length, 1);
  assert.equal(store.getTasks()[0], task);
});

test("addTask trims surrounding whitespace", () => {
  const { store } = makeStore();
  const task = store.addTask("   Write report  ");
  assert.equal(task.title, "Write report");
});

test("addTask rejects empty, blank, and non-string titles", () => {
  const { store } = makeStore();
  assert.equal(store.addTask(""), null);
  assert.equal(store.addTask("   "), null);
  assert.equal(store.addTask(null), null);
  assert.equal(store.addTask(undefined), null);
  assert.equal(store.addTask(42), null);
  assert.equal(store.getTasks().length, 0);
});

/* ---------------- toggle ---------------- */

test("toggleTask flips completion both ways", () => {
  const { store } = makeStore();
  const task = store.addTask("Read a book");

  assert.equal(store.toggleTask(task.id).completed, true);
  assert.equal(store.toggleTask(task.id).completed, false);
});

test("toggleTask returns null for an unknown id", () => {
  const { store } = makeStore();
  store.addTask("One");
  assert.equal(store.toggleTask("nope"), null);
});

/* ---------------- edit ---------------- */

test("editTask updates and trims the title", () => {
  const { store } = makeStore();
  const task = store.addTask("Old title");
  const updated = store.editTask(task.id, "  New title  ");
  assert.equal(updated.title, "New title");
  assert.equal(store.getTasks()[0].title, "New title");
});

test("editTask rejects blank titles and unknown ids without mutating", () => {
  const { store } = makeStore();
  const task = store.addTask("Keep me");

  assert.equal(store.editTask(task.id, "   "), null);
  assert.equal(store.editTask("missing", "X"), null);
  assert.equal(store.getTasks()[0].title, "Keep me");
});

/* ---------------- delete ---------------- */

test("deleteTask removes only the matching task", () => {
  const { store } = makeStore();
  const a = store.addTask("A");
  const b = store.addTask("B");

  const removed = store.deleteTask(a.id);
  assert.equal(removed.id, a.id);
  assert.deepEqual(
    store.getTasks().map((t) => t.id),
    [b.id]
  );
  assert.equal(store.deleteTask(a.id), null);
});

/* ---------------- clear completed ---------------- */

test("clearCompleted drops finished tasks and reports the count", () => {
  const { store } = makeStore();
  const a = store.addTask("A");
  store.addTask("B");
  const c = store.addTask("C");
  store.toggleTask(a.id);
  store.toggleTask(c.id);

  assert.equal(store.clearCompleted(), 2);
  assert.deepEqual(
    store.getTasks().map((t) => t.title),
    ["B"]
  );
  assert.equal(store.clearCompleted(), 0);
});

/* ---------------- filters ---------------- */

test("setFilter switches between all, active, and completed views", () => {
  const { store } = makeStore();
  const a = store.addTask("A");
  const b = store.addTask("B");
  store.toggleTask(a.id);

  assert.deepEqual(store.getFilteredTasks("all").map((t) => t.id), [a.id, b.id]);
  assert.deepEqual(store.getFilteredTasks("active").map((t) => t.id), [b.id]);
  assert.deepEqual(store.getFilteredTasks("completed").map((t) => t.id), [a.id]);

  store.setFilter("active");
  assert.equal(store.filter, "active");
  assert.deepEqual(store.getFilteredTasks().map((t) => t.id), [b.id]);
});

test("setFilter throws on an invalid filter", () => {
  const { store } = makeStore();
  assert.throws(() => store.setFilter("recent"), /Invalid filter/);
  assert.deepEqual(FILTERS, ["all", "active", "completed"]);
});

/* ---------------- counts ---------------- */

test("getCounts reports total, active, and completed", () => {
  const { store } = makeStore();
  const a = store.addTask("A");
  store.addTask("B");
  store.addTask("C");
  store.toggleTask(a.id);

  assert.deepEqual(store.getCounts(), { total: 3, completed: 1, active: 2 });
});

/* ---------------- persistence ---------------- */

test("mutations persist to storage and reload into a new store", () => {
  const storage = createStorage();
  let seq = 0;
  const idGenerator = () => `task-${++seq}`;

  const first = new TaskStore({ storage, idGenerator });
  const task = first.addTask("Survives reload");
  first.toggleTask(task.id);
  first.editTask(task.id, "Survives reload!");
  first.addTask("Second task");

  const raw = storage.getItem(STORAGE_KEY);
  assert.ok(raw, "tasks should be written to storage");
  assert.equal(JSON.parse(raw).length, 2);

  const second = new TaskStore({ storage, idGenerator });
  const titles = second.getTasks().map((t) => t.title);
  assert.deepEqual(titles, ["Survives reload!", "Second task"]);
  assert.equal(second.getTasks()[0].completed, true);
  assert.equal(second.getTasks()[0].id, task.id);
});

test("deletions persist to storage", () => {
  const storage = createStorage();
  const store = new TaskStore({ storage });
  const task = store.addTask("Temporary");
  store.deleteTask(task.id);

  const reloaded = new TaskStore({ storage });
  assert.equal(reloaded.getTasks().length, 0);
});

test("load recovers gracefully from corrupt JSON", () => {
  const storage = createStorage();
  storage.setItem(STORAGE_KEY, "{not valid json");
  const store = new TaskStore({ storage });
  assert.deepEqual(store.getTasks(), []);
});

test("load skips malformed entries and duplicate ids", () => {
  const storage = createStorage();
  storage.setItem(
    STORAGE_KEY,
    JSON.stringify([
      { id: "a", title: "Good", completed: false },
      { id: "a", title: "Duplicate id", completed: true },
      { id: "b", title: "   " },
      null,
      "junk",
      { title: "No id still loads", completed: true },
    ])
  );
  const store = new TaskStore({ storage });
  const tasks = store.getTasks();
  assert.equal(tasks.length, 2);
  assert.equal(tasks[0].title, "Good");
  assert.equal(tasks[1].title, "No id still loads");
  assert.equal(tasks[1].completed, true);
});

test("a store without storage keeps working in memory", () => {
  const store = new TaskStore();
  store.addTask("Memory only");
  assert.equal(store.getTasks().length, 1);
});

/* ---------------- subscriptions ---------------- */

test("subscribers are notified on mutations and filter changes", () => {
  const { store } = makeStore();
  let calls = 0;
  const unsubscribe = store.subscribe(() => calls++);

  const task = store.addTask("A"); // 1
  store.toggleTask(task.id); // 2
  store.editTask(task.id, "B"); // 3
  store.setFilter("active"); // 4
  store.deleteTask(task.id); // 5
  assert.equal(calls, 5);

  unsubscribe();
  store.addTask("C");
  assert.equal(calls, 5, "unsubscribed listener must not fire");
});

test("setting the same filter twice does not notify", () => {
  const { store } = makeStore();
  let calls = 0;
  store.subscribe(() => calls++);
  store.setFilter("all");
  assert.equal(calls, 0);
});
