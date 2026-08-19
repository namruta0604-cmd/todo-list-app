// TaskFlow - To-Do List Web App
// Built with vanilla JavaScript and browser localStorage.

// ------------------------------
// DOM references and application state
// ------------------------------
const STORAGE_KEY = "taskflow_tasks";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const pendingCount = document.getElementById("pendingCount");
const currentDate = document.getElementById("currentDate");
const formError = document.getElementById("formError");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptyText = document.getElementById("emptyText");
const clearCompletedButton = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = loadTasks();
let currentFilter = "all";

// ------------------------------
// Date display
// ------------------------------

// Display the current day, date, month and year.
// The Date object reads the user's current local date automatically.
function renderCurrentDate() {
  const today = new Date();

  currentDate.textContent = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// ------------------------------
// localStorage
// ------------------------------

// Load tasks from localStorage when the application starts.
// JSON.parse converts the saved string back into a JavaScript array.
function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (!savedTasks) {
      return [];
    }

    const parsedTasks = JSON.parse(savedTasks);
    return Array.isArray(parsedTasks) ? parsedTasks : [];
  } catch (error) {
    console.error("Unable to load tasks:", error);
    return [];
  }
}

// Save the complete task array to localStorage.
// JSON.stringify converts the JavaScript array into a string.
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Unable to save tasks:", error);
  }
}

// ------------------------------
// Utility functions
// ------------------------------

// Create a unique task ID.
function createTaskId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// Display an error below the input.
function showFormError(message) {
  formError.textContent = message;
}

// ------------------------------
// Rendering
// ------------------------------

function getFilteredTasks() {
  if (currentFilter === "pending") {
    return tasks.filter((task) => !task.completed);
  }

  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

function updateEmptyState(filteredTasks) {
  const hasTasks = filteredTasks.length > 0;
  emptyState.classList.toggle("hidden", hasTasks);

  if (hasTasks) {
    return;
  }

  if (currentFilter === "pending" && tasks.length > 0) {
    emptyTitle.textContent = "No pending tasks";
    emptyText.textContent = "Great job! You have completed all your tasks.";
  } else if (currentFilter === "completed" && tasks.length > 0) {
    emptyTitle.textContent = "No completed tasks";
    emptyText.textContent = "Completed tasks will appear here.";
  } else {
    emptyTitle.textContent = "No tasks yet";
    emptyText.textContent = "Add your first task above and start getting things done.";
  }
}

function renderTasks() {
  taskList.innerHTML = "";

  const filteredTasks = getFilteredTasks();

  filteredTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";

    if (task.completed) {
      item.classList.add("completed");
    }

    // Checkbox: safely changes only the task's completed state.
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Complete task: ${task.title}`);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    // textContent is used instead of innerHTML so user-entered text
    // is treated as plain text and cannot inject HTML.
    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "icon-btn";
    editButton.textContent = "Edit";
    editButton.setAttribute("aria-label", `Edit task: ${task.title}`);
    editButton.addEventListener("click", () => editTask(task.id));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "icon-btn delete";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete task: ${task.title}`);
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    actions.append(editButton, deleteButton);
    item.append(checkbox, title, actions);
    taskList.appendChild(item);
  });

  const numberOfPendingTasks = tasks.filter((task) => !task.completed).length;
  pendingCount.textContent = numberOfPendingTasks;

  updateEmptyState(filteredTasks);
}

// ------------------------------
// Task management
// ------------------------------

// Add a new task after validating the user's input.
function addTask(title) {
  tasks.unshift({
    id: createTaskId(),
    title,
    completed: false,
    createdAt: new Date().toISOString()
  });

  saveTasks();
  renderTasks();
}

// Toggle completed/uncompleted state.
function toggleTask(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }

    return task;
  });

  saveTasks();
  renderTasks();
}

// Edit an existing task.
function editTask(id) {
  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return;
  }

  const updatedTitle = window.prompt("Edit your task:", task.title);

  if (updatedTitle === null) {
    return;
  }

  const cleanedTitle = updatedTitle.trim();

  if (!cleanedTitle) {
    window.alert("Task cannot be empty.");
    return;
  }

  task.title = cleanedTitle;

  saveTasks();
  renderTasks();
}

// Delete a task after confirmation.
function deleteTask(id) {
  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return;
  }

  const confirmed = window.confirm(`Delete "${task.title}"?`);

  if (!confirmed) {
    return;
  }

  tasks = tasks.filter((item) => item.id !== id);

  saveTasks();
  renderTasks();
}

// Remove all completed tasks.
function clearCompletedTasks() {
  const completedCount = tasks.filter((task) => task.completed).length;

  if (completedCount === 0) {
    return;
  }

  const confirmed = window.confirm(
    `Clear ${completedCount} completed task${completedCount === 1 ? "" : "s"}?`
  );

  if (!confirmed) {
    return;
  }

  tasks = tasks.filter((task) => !task.completed);

  saveTasks();
  renderTasks();
}

// ------------------------------
// Event listeners
// ------------------------------

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (!title) {
    showFormError("Please enter a task before adding it.");
    taskInput.focus();
    return;
  }

  showFormError("");
  addTask(title);

  taskInput.value = "";
  taskInput.focus();
});

taskInput.addEventListener("input", () => {
  if (taskInput.value.trim()) {
    showFormError("");
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      filterButton.classList.toggle("active", filterButton === button);
    });

    renderTasks();
  });
});

clearCompletedButton.addEventListener("click", clearCompletedTasks);

// ------------------------------
// Application startup
// ------------------------------

renderCurrentDate();
renderTasks();
