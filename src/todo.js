const STORAGE_KEY = "cartoon-code-quest-tasks";

export function initTodoApp(root) {
  const taskForm = root.querySelector("#taskForm");
  const taskInput = root.querySelector("#taskInput");
  const prioritySelect = root.querySelector("#prioritySelect");
  const taskList = root.querySelector("#taskList");
  const stats = root.querySelector("#stats");
  const emptyState = root.querySelector("#emptyState");
  const taskItemTemplate = root.querySelector("#taskItemTemplate");
  const filterButtons = Array.from(root.querySelectorAll(".filter-btn"));

  let tasks = [];
  let activeFilter = "all";

  function loadTasks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        tasks = parsed;
      }
    } catch {
      tasks = [];
    }
  }

  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function formatTime(isoTime) {
    const date = new Date(isoTime);
    return date.toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function getFilteredTasks() {
    if (activeFilter === "open") {
      return tasks.filter((task) => !task.done);
    }
    if (activeFilter === "done") {
      return tasks.filter((task) => task.done);
    }
    return tasks;
  }

  function updateStats() {
    const doneCount = tasks.filter((task) => task.done).length;
    const openCount = tasks.length - doneCount;
    stats.textContent = `${tasks.length} total | ${openCount} open | ${doneCount} done`;
  }

  function render() {
    taskList.innerHTML = "";
    const filteredTasks = getFilteredTasks();

    for (const task of filteredTasks) {
      taskList.append(createTaskElement(task));
    }

    emptyState.hidden = filteredTasks.length > 0;
    updateStats();
  }

  function setActiveFilter(nextFilter) {
    activeFilter = nextFilter;
    for (const button of filterButtons) {
      const isActive = button.dataset.filter === nextFilter;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    }
    render();
  }

  function createTaskElement(task) {
    const fragment = taskItemTemplate.content.cloneNode(true);
    const taskItem = fragment.querySelector(".task-item");
    const doneToggle = fragment.querySelector(".done-toggle");
    const taskTitle = fragment.querySelector(".task-title");
    const priorityPill = fragment.querySelector(".priority-pill");
    const taskTime = fragment.querySelector(".task-time");
    const deleteBtn = fragment.querySelector(".delete-btn");

    taskItem.dataset.id = task.id;
    taskItem.classList.toggle("is-done", task.done);
    taskTitle.textContent = task.text;
    priorityPill.textContent = task.priority.toUpperCase();
    priorityPill.dataset.level = task.priority;
    taskTime.textContent = formatTime(task.createdAt);
    doneToggle.setAttribute("aria-pressed", String(task.done));
    doneToggle.setAttribute(
      "aria-label",
      task.done ? "Mark as open" : "Mark as done"
    );

    doneToggle.addEventListener("click", () => {
      const idx = tasks.findIndex((item) => item.id === task.id);
      if (idx === -1) return;
      tasks[idx].done = !tasks[idx].done;
      saveTasks();
      render();
    });

    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      saveTasks();
      render();
    });

    return fragment;
  }

  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      text,
      priority: prioritySelect.value,
      done: false,
      createdAt: new Date().toISOString(),
    });

    saveTasks();
    taskForm.reset();
    prioritySelect.value = "medium";
    taskInput.focus();
    render();
  });

  for (const button of filterButtons) {
    button.addEventListener("click", () => setActiveFilter(button.dataset.filter));
  }

  loadTasks();
  setActiveFilter("all");
}
