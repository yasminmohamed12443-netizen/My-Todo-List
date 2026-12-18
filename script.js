// Get HTML Elements

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const completedCount = document.getElementById("completedCount");
const totalCount = document.getElementById("totalCount");


// Add New Task

addTaskBtn.addEventListener("click", function () {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create New List Item

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    // Complete Button

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";

    completeBtn.addEventListener("click", function () {
        li.classList.toggle("completed");
        updateCounts();
    });

    // Delete Button

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateCounts();
    });

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";

    updateCounts();

});


// Update Task Counts

function updateCounts() {

    const allTasks = taskList.querySelectorAll("li");

    const completedTasks = taskList.querySelectorAll("li.completed");

    totalCount.textContent = allTasks.length;

    completedCount.textContent = completedTasks.length;

}