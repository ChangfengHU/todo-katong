import "./styles.css";
import { initTodoApp } from "./todo.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <div class="bg-shape shape-a" aria-hidden="true"></div>
  <div class="bg-shape shape-b" aria-hidden="true"></div>
  <div class="bg-shape shape-c" aria-hidden="true"></div>

  <main class="app-shell">
    <header class="hero card">
      <p class="chip">Cartoon Mode</p>
      <h1 class="hero-title">Code Quest Tasks SLOT 最新冲突测试</h1>
      <p>Track coding todos with fun visual cards.</p>
    </header>

    <section class="composer card" aria-label="Create task">
      <form id="taskForm" class="task-form">
        <label class="sr-only" for="taskInput">Task</label>
        <input
          id="taskInput"
          name="task"
          type="text"
          maxlength="100"
          placeholder="e.g. Refactor auth middleware"
          required
        />

        <label class="sr-only" for="prioritySelect">Priority</label>
        <select id="prioritySelect" name="priority" aria-label="Priority">
          <option value="low">Low</option>
          <option value="medium" selected>Medium</option>
          <option value="high">High</option>
        </select>

        <button type="submit" class="btn-primary">Add Task</button>
      </form>
    </section>

    <section class="filters card" aria-label="Task filter">
      <div class="filter-group" role="tablist" aria-label="Task status filter">
        <button type="button" class="filter-btn is-active" data-filter="all">All</button>
        <button type="button" class="filter-btn" data-filter="open">Open</button>
        <button type="button" class="filter-btn" data-filter="done">Done</button>
      </div>
      <div class="stats" id="stats" aria-live="polite"></div>
    </section>

    <section class="list card" aria-label="Task list">
      <ul id="taskList"></ul>
      <p id="emptyState" class="empty-state">No tasks yet. Add your first coding quest.</p>
    </section>
  </main>

  <template id="taskItemTemplate">
    <li class="task-item">
      <button type="button" class="done-toggle" aria-label="Toggle complete"></button>
      <div class="task-content">
        <p class="task-title"></p>
        <div class="task-meta">
          <span class="priority-pill"></span>
          <span class="task-time"></span>
        </div>
      </div>
      <button type="button" class="delete-btn" aria-label="Delete task">Delete</button>
    </li>
  </template>
`;

initTodoApp(app);
