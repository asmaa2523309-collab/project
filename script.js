const taskInput =
document.getElementById("taskInput");

const addBtn =
document.getElementById("addBtn");

const taskList =
document.getElementById("taskList");

const darkModeBtn =
document.getElementById("darkModeBtn");

const totalTasks =
document.getElementById("totalTasks");

const completedTasks =
document.getElementById("completedTasks");

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

/* ADD TASK */

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        addTask();
    }

});

function addTask(){

    const taskText =
    taskInput.value.trim();

    if(taskText === ""){

        alert("Please enter a task ✨");

        return;
    }

    const task = {

        text: taskText,

        completed: false
    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";
}

/* RENDER */

function renderTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li =
        document.createElement("li");

        if(task.completed){

            li.classList.add("completed");
        }

        li.innerHTML = `

            <span class="taskText">
                ${task.text}
            </span>

            <div class="taskBtns">

                <button
                    class="checkBtn"
                    onclick="toggleTask(${index})">
                    ✔
                </button>

                <button
                    class="deleteBtn"
                    onclick="deleteTask(${index})">
                    ✖
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

    updateStats();
}

/* DELETE */

function deleteTask(index){

    tasks.splice(index, 1);

    saveTasks();

    renderTasks();
}

/* COMPLETE */

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();

    renderTasks();
}

/* SAVE */

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

/* STATS */

function updateStats(){

    totalTasks.textContent =
    tasks.length;

    const doneTasks =
    tasks.filter(task =>
        task.completed
    ).length;

    completedTasks.textContent =
    doneTasks;
}

/* DARK MODE */

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark")
    );

});

if(
    localStorage.getItem("darkMode")
    === "true"
){

    document.body.classList.add("dark");
}