const input = document.querySelector("#inpBox");
const form = document.querySelector("#todoForm");
const list = document.querySelector("#todoList");

let todos = [];

let isEditing = false;

// =========================
// LOAD TODOS
// =========================

const saveTodos = localStorage.getItem("todos");

if (saveTodos) {
  todos = JSON.parse(saveTodos);

  render();
}

// =========================
// ADD TODO
// =========================

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const text = input.value.trim();

  if (!text) return;

  todos.push({
    id: Date.now(),
    text: text,
  });

  render();

  input.value = "";
});

// =========================
// RENDER TODOS
// =========================

function render() {
  list.innerHTML = "";

  localStorage.setItem("todos", JSON.stringify(todos));

  // EMPTY STATE

  if (todos.length === 0) {
    list.innerHTML = `
      <li class="empty">
        No tasks available
      </li>
    `;

    return;
  }

  todos.forEach(function (item) {
    const li = document.createElement("li");

    li.className = "todo-item";

    li.dataset.id = item.id;

    li.innerHTML = `
      <span class="todo-text">${item.text}</span>

      <div class="actions">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// =========================
// SAVE EDIT
// =========================

function saveEdit(li, id) {
  const inputEdit = li.querySelector(".edit-input");

  const newText = inputEdit.value.trim();

  if (!newText) return;

  todos = todos.map(function (item) {
    return item.id === id
      ? {
          ...item,
          text: newText,
        }
      : item;
  });

  isEditing = false;

  render();
}

// =========================
// DELETE + EDIT + SAVE
// =========================

list.addEventListener("click", function (e) {
  const li = e.target.closest(".todo-item");

  if (!li) return;

  const id = Number(li.dataset.id);

  // =========================
  // DELETE
  // =========================

  if (e.target.classList.contains("delete-btn")) {
    todos = todos.filter(function (item) {
      return item.id !== id;
    });

    render();

    return;
  }

  // =========================
  // EDIT
  // =========================

  if (e.target.classList.contains("edit-btn")) {
    // PREVENT MULTIPLE EDIT

    if (isEditing) return;

    isEditing = true;

    const span = li.querySelector(".todo-text");

    const currentText = span.textContent;

    const inputEdit = document.createElement("input");

    inputEdit.type = "text";

    inputEdit.value = currentText;

    inputEdit.className = "edit-input";

    span.replaceWith(inputEdit);

    inputEdit.focus();

    e.target.textContent = "Save";

    e.target.classList.remove("edit-btn");

    e.target.classList.add("save-btn");

    // ENTER KEY SAVE

    inputEdit.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        saveEdit(li, id);
      }
    });

    return;
  }

  // =========================
  // SAVE BUTTON CLICK
  // =========================

  if (e.target.classList.contains("save-btn")) {
    saveEdit(li, id);
  }
});
