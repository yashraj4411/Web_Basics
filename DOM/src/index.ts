interface TODO {
  id: string;
  task: string;
}

// Store tasks
let todos: TODO[] = [];

// Edit mode tracker
let editId: string | null = null;

// Target elements
let form = document.getElementById("form") as HTMLFormElement;
let input = document.getElementById("inputValue") as HTMLInputElement;
let listItems = document.getElementById("items") as HTMLUListElement;

// Submit (Add / Update)
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let value = input.value.trim();
  if (!value) return;

  if (editId) {
    // Update existing task
    todos = todos.map((item) =>
      item.id === editId ? { ...item, task: value } : item
    );
    editId = null;
  } else {
    // Add new task
    let newTask: TODO = {
      id: Date.now().toString(),
      task: value,
    };
    todos.push(newTask);
  }

  input.value = "";
  render();
});

// Click events (Delete + Edit)
listItems.addEventListener("click", (e) => {
  let target = e.target as HTMLElement;

  // DELETE
  if (target.classList.contains("delete-btn")) {
    let id = target.getAttribute("data-id");
    if (id) deleteNode(id);
  }

  // EDIT
  if (target.classList.contains("edit-btn")) {
    let id = target.getAttribute("data-id");
    if (id) editNode(id);
  }
});

// Render function
function render() {
  listItems.innerHTML = "";

  todos.forEach((item) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span>${item.task}</span>
      <button data-id="${item.id}" class="delete-btn">Delete</button>
      <button data-id="${item.id}" class="edit-btn">Edit</button>
    `;

    listItems.appendChild(li);
  });
}

// Delete function
function deleteNode(id: string) {
  todos = todos.filter((item) => item.id !== id);
  render();
}

// Edit function
function editNode(id: string) {
  let todo = todos.find((item) => item.id === id);

  if (todo) {
    input.value = todo.task;
    editId = id;
  }
}