const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const status = document.getElementById("status");
const clearDoneBtn = document.getElementById("clear-done");

let tasks = [];

function render() {
  list.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const label = document.createElement("span");
    label.textContent = task.text;
    label.addEventListener("click", () => {
      task.done = !task.done;
      render();
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove";
    removeBtn.textContent = "✕";
    removeBtn.setAttribute("aria-label", `Remove ${task.text}`);
    removeBtn.addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      render();
    });

    li.append(label, removeBtn);
    list.appendChild(li);
  });

  const remaining = tasks.filter((t) => !t.done).length;
  status.textContent = `${remaining} remaining`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({
    id: crypto.randomUUID(),
    text,
    done: false,
  });

  input.value = "";
  input.focus();
  render();
});

clearDoneBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  render();
});

render();
