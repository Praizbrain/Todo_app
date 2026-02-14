const STORAGE_KEY = "my_todos_v1";

function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  try {
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  const tasks = loadTasks();

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;

    // click to delete
    li.onclick = () => {
      tasks.splice(index, 1);
      saveTasks(tasks);
      renderTasks();
    };

    list.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");
  const value = input.value.trim();
  if (!value) return;

  const tasks = loadTasks();
  tasks.push(value);
  saveTasks(tasks);

  input.value = "";
  renderTasks();
}
document.addEventListener("DOMContentLoaded", () => {
    renderTasks();
  
    const input = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const clearBtn = document.getElementById("clearBtn");
  
    addBtn.addEventListener("click", addTask);
  
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") addTask();
    });
  
    clearBtn.addEventListener("click", () => {
      saveTasks([]);
      renderTasks();
    });
  });  