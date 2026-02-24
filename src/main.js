import "./styles.css";
import { initTodoApp } from "./todo.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <div class="bg-shape shape-a" aria-hidden="true"></div>
  <div class="bg-shape shape-b" aria-hidden="true"></div>
  <div class="bg-shape shape-c" aria-hidden="true"></div>

  <main class="app-shell">
    <header class="hero card">
      <p class="chip">todo-list</p>
      <h1 class="hero-title">todo-list</h1>
      <p>record your todo-list</p>
    </header>

    <section class="composer card" aria-label="create task">
      <form id="taskForm" class="task-form">
        <label class="sr-only" for="taskInput">task</label>
        <input
          id="taskInput"
          name="task"
          type="text"
          maxlength="100"
          placeholder="please enter the task"
          required
        />

        <label class="sr-only" for="prioritySelect">priority</label>
        <select id="prioritySelect" name="priority" aria-label="priority">
          <option value="low">Low</option>
          <option value="medium" selected>Medium</option>
          <option value="high">High</option>
        </select>

        <button type="submit" class="btn-primary">add task</button>
      </form>
    </section>

    <section class="filters card" aria-label="task filter">
      <div class="filter-group" role="tablist" aria-label="task status filter">
        <button type="button" class="filter-btn is-active" data-filter="all">all</button>
        <button type="button" class="filter-btn" data-filter="todo">todo</button>
        <button type="button" class="filter-btn" data-filter="done">done</button>
      </div>
      <div class="stats" id="stats" aria-live="polite"></div>
    </section>

    <section class="list card" aria-label="task list">
      <ul id="taskList"></ul>
      <p id="emptyState" class="empty-state">No tasks yet. Add your first task.</p>
    </section>
  </main>

  <template id="taskItemTemplate">
    <li class="task-item">
      <button type="button" class="done-toggle" aria-label="Toggle todo"></button>
      <div class="task-content">
        <p class="task-title"></p>
        <div class="task-meta">
          <span class="priority-pill"></span>
          <span class="task-time"></span>
        </div>
      </div>
      <button type="button" class="delete-btn" aria-label="delete task">delete</button>
    </li>
  </template>
`;

initTodoApp(app);