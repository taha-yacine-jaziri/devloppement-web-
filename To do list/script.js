const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const errorEl = document.getElementById("error");
const listEl = document.getElementById("task-list");
const emptyEl = document.getElementById("empty");
const remainingEl = document.getElementById("remaining");
const filterBtns = document.querySelectorAll(".filter");

// Load saved tasks; if the stored data is broken, start with an empty list
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  } catch (e) {
    return [];
  }
}

// Each task: { id, text, done }
let tasks = loadTasks();
let currentFilter = "all";

// Called after every change so tasks survive a page reload
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add a task (empty tasks are refused)
function addTask() {
  const text = input.value.trim();
  if (text === "") {
    errorEl.textContent = "Veuillez écrire une tâche avant d'ajouter.";
    return;
  }
  errorEl.textContent = "";
  tasks.push({ id: Date.now(), text: text, done: false });   // Date.now() = unique id
  input.value = "";
  input.focus();
  save();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  task.done = !task.done;
  save();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  save();
  render();
}

function editTask(id, newText) {
  const text = newText.trim();
  if (text !== "") {                       // keep the old text if the new one is empty
    tasks.find((t) => t.id === id).text = text;
    save();
  }
  render();
}

// Replace the text with an input field so the user can modify the task
function startEdit(li, task) {
  const textEl = li.querySelector(".task-text");
  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.value = task.text;
  editInput.className = "edit-input";
  editInput.setAttribute("aria-label", "Modifier la tâche");
  li.replaceChild(editInput, textEl);
  editInput.focus();

  // "finished" stops Enter, Escape and blur from running the edit twice
  let finished = false;

  editInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      finished = true;
      editTask(task.id, editInput.value);  // confirm
    }
    if (e.key === "Escape") {
      finished = true;
      render();                            // cancel: redraw without saving
    }
  });

  editInput.addEventListener("blur", () => {
    if (!finished) editTask(task.id, editInput.value);   // clicking elsewhere saves
  });
}

// Build one <li> for a task
function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = task.done ? "task done" : "task";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", "Terminée");
  checkbox.addEventListener("change", () => toggleTask(task.id));

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = task.text;            // textContent (not innerHTML) = safe against injected HTML

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.textContent = "Modifier";
  editBtn.addEventListener("click", () => startEdit(li, task));

  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "btn-delete";
  delBtn.textContent = "Supprimer";
  delBtn.addEventListener("click", () => deleteTask(task.id));

  li.append(checkbox, span, editBtn, delBtn);
  return li;
}

// Redraw the whole list according to the current filter
function render() {
  listEl.innerHTML = "";

  const visible = tasks.filter((t) => {
    if (currentFilter === "active") return !t.done;
    if (currentFilter === "done") return t.done;
    return true;
  });

  visible.forEach((task) => listEl.appendChild(createTaskElement(task)));

  emptyEl.classList.toggle("hidden", visible.length > 0);
  remainingEl.textContent = tasks.filter((t) => !t.done).length;   // remaining = not done
}

// ---------- Events ----------
addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();        // Enter key also adds the task
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
    render();
  });
});

render();