// Store tasks
let todos = [];
// Edit mode tracker
let editId = null;
// Target elements
let form = document.getElementById("form");
let input = document.getElementById("inputValue");
let listItems = document.getElementById("items");
// Submit (Add / Update)
form.addEventListener("submit", (e) => {
    e.preventDefault();
    let value = input.value.trim();
    if (!value)
        return;
    if (editId) {
        // Update existing task
        todos = todos.map((item) => item.id === editId ? Object.assign(Object.assign({}, item), { task: value }) : item);
        editId = null;
    }
    else {
        // Add new task
        let newTask = {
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
    let target = e.target;
    // DELETE
    if (target.classList.contains("delete-btn")) {
        let id = target.getAttribute("data-id");
        if (id)
            deleteNode(id);
    }
    // EDIT
    if (target.classList.contains("edit-btn")) {
        let id = target.getAttribute("data-id");
        if (id)
            editNode(id);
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
function deleteNode(id) {
    todos = todos.filter((item) => item.id !== id);
    render();
}
// Edit function
function editNode(id) {
    let todo = todos.find((item) => item.id === id);
    if (todo) {
        input.value = todo.task;
        editId = id;
    }
}
export {};
