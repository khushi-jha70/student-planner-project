let total = 0;

let completed = 0;

function addTask() {

    let subject = document.getElementById("subject").value;

    let hours = document.getElementById("hours").value;

    let priority = document.getElementById("priority").value;

    let taskList = document.getElementById("taskList");

    if(subject === "" || hours === "") {

        alert("Please Fill All Fields!");

        return;
    }

    let div = document.createElement("div");

    div.classList.add("task");

    div.innerHTML = `
    
        <h3>${subject}</h3>

        <p>Study Hours: ${hours}</p>

        <p>Priority: ${priority}</p>

        <button class="complete-btn" onclick="completeTask(this)">
            Complete
        </button>

        <button class="delete-btn" onclick="deleteTask(this)">
            Delete
        </button>
    `;

    taskList.appendChild(div);

    total++;

    updateStats();

    document.getElementById("subject").value = "";

    document.getElementById("hours").value = "";
}

function completeTask(button) {

    let taskDiv = button.parentElement;

    taskDiv.style.backgroundColor = "lightgreen";

    completed++;

    updateStats();

    button.disabled = true;
}

function deleteTask(button) {

    button.parentElement.remove();

    total--;

    updateStats();
}

function updateStats() {

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;
}