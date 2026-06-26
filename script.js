const inputBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// Save data to Local Storage
const saveData = () => {
    localStorage.setItem("todoData", todoList.innerHTML);
};

// Show data from Local Storage
const showData = () => {
    todoList.innerHTML = localStorage.getItem("todoData") || "";
};

// Add Todo
const addTodo = () => {
    const inputText = inputBox.value.trim();

    if (inputText.length <= 0) {
        alert('You must write something');
        return;
    }

    // Create list item
    const li = document.createElement("li");

    const p = document.createElement("p");
    p.innerText = inputText;
    li.appendChild(p);

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("btn", "editBtn");
    li.appendChild(editBtn);

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Remove";
    deleteBtn.classList.add("btn", "deleteBtn");
    li.appendChild(deleteBtn);

    todoList.appendChild(li);

    inputBox.value = "";

    saveData();
};

addBtn.addEventListener('click', addTodo);

// Event Delegation for Edit & Delete


todoList.addEventListener("click", (e) => {

    // Delete Task
    if (e.target.classList.contains("deleteBtn")) {
        e.target.parentElement.remove();
        saveData();
    }

    // Edit Task
    if (e.target.classList.contains("editBtn")) {
        const p = e.target.parentElement.querySelector("p");

        const newText = prompt("Edit your task:", p.innerText);

        if (newText !== null && newText.trim() !== "") {
            p.innerText = newText.trim();
            saveData();
        }
    }
});

// Load saved tasks on page refresh
showData();