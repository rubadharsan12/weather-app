const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const filters = document.querySelectorAll(".filters button");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// Save to localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Render Tasks
function renderTodos() {
  list.innerHTML = "";

  let filteredTodos = todos.filter(todo => {
    if (currentFilter === "active") return !todo.completed;
    if (currentFilter === "completed") return todo.completed;
    return true;
  });

  filteredTodos.forEach((todo, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${todo.completed ? "completed" : ""}">
        ${todo.text}
      </span>
      <div class="actions">
        <button data-action="toggle">✔</button>
        <button data-action="edit">✏</button>
        <button data-action="delete">❌</button>
      </div>
    `;

    li.dataset.index = index;
    list.appendChild(li);
  });
}

// Add Task
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const newTodo = {
    text: input.value,
    completed: false
  };

  todos.push(newTodo);
  saveTodos();
  renderTodos();

  input.value = "";
});

// Event Delegation (CRUD)
list.addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  const li = e.target.closest("li");
  const index = li.dataset.index;

  if (action === "toggle") {
    todos[index].completed = !todos[index].completed;
  }

  if (action === "delete") {
    todos.splice(index, 1);
  }

  if (action === "edit") {
    const newText = prompt("Edit task:", todos[index].text);
    if (newText) {
      todos[index].text = newText;
    }
  }

  saveTodos();
  renderTodos();
});

// Filters
filters.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filters .active").classList.remove("active");
    btn.classList.add("active");

    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

// Initial Load
renderTodos();