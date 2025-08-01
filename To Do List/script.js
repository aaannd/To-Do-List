const timeEl = document.getElementById("time");
setInterval(() => {
  const now = new Date();
  timeEl.textContent = now.toLocaleString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}, 1000);

function addTask() {
  const taskInput = document.getElementById("taskInput").value.trim();
  const priority = document.getElementById("priority").value;
  const date = document.getElementById("date").value;
  if (!taskInput || !date) return alert("Tugas dan tanggal wajib diisi");

  const taskItem = document.createElement("li");
  taskItem.className = `task-item priority-${priority}`;

  const isLate = new Date(date) < new Date(new Date().toDateString());
  const priorityClass = `priority-${priority}`;
  const checkboxClass = `checkbox-${priority}`;

  taskItem.innerHTML = `
          <div>
            <input type="checkbox" class="${checkboxClass}" onchange="completeTask(this)" />
            <span class="${priorityClass} ${isLate ? "overdue" : ""}">
              ${taskInput} - <small>${date}</small>
            </span>
          </div>
          <button onclick="deleteTask(this)">❌</button>
        `;

  document.getElementById("todoList").appendChild(taskItem);
  document.getElementById("taskInput").value = "";
}

function completeTask(checkbox) {
  const item = checkbox.closest("li");
  item.classList.add("done");
  document.getElementById("doneList").appendChild(item);
}

function deleteTask(btn) {
  const item = btn.closest("li");
  item.remove();
}

function deleteAll() {
  document.getElementById("todoList").innerHTML = "";
  document.getElementById("doneList").innerHTML = "";
}

const darkModeToggle = document.getElementById("darkModeToggle");
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
