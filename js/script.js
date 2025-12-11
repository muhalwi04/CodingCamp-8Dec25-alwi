const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterSelect = document.getElementById("filterSelect");
const clearAllBtn = document.getElementById("clearAllBtn");

let tasks = [];

function renderTasks(filter) {
  const activeFilter = filter || (filterSelect ? filterSelect.value : "all");
  taskList.innerHTML = "";

  let filtered = tasks;

  if (activeFilter === "pending") {
    filtered = tasks.filter(t => !t.done);
  } else if (activeFilter === "done") {
    filtered = tasks.filter(t => t.done);
  }

  if (filtered.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
    return;
  }

  filtered.forEach((task, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${task.text}</td>
      <td>${task.date}</td>
      <td class="${task.done ? "status-done" : ""}">
        ${task.done ? "Done" : "Pending"}
      </td>
      <td>
        <button onclick="toggleStatus(${index})">✔</button>
        <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
      </td>
    `;

    taskList.appendChild(row);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  const date = dateInput.value;

  if (text === "" || date === "") {
    alert("Please fill both fields!");
    return;
  }

  tasks.push({ text, date, done: false });
  taskInput.value = "";
  dateInput.value = "";

  renderTasks(filterSelect.value);
}

function toggleStatus(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks(filterSelect.value);
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks(filterSelect.value);
}

addBtn.addEventListener("click", addTask);

filterSelect.addEventListener("change", () => {
  renderTasks(filterSelect.value);
});

clearAllBtn.addEventListener("click", () => {
  if (tasks.length === 0) return;
  const confirmDelete = confirm("Delete all tasks?");
  if (!confirmDelete) return;
  tasks = [];
  renderTasks(filterSelect.value);
});

renderTasks(filterSelect.value);