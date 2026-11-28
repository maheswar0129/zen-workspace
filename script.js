
let goals = JSON.parse(
    localStorage.getItem("zenGoals") || "null"
) || [
    { name: "Educational Growth", done: false },
    { name: "Income Generation", done: false },
    { name: "Personal Development", done: false }
];

const goalList = document.getElementById("goalList");
const goalInput = document.getElementById("goalInput");
const goalForm = document.getElementById("goalForm");

function renderGoals() {
    goalList.replaceChildren();

    goals.forEach((goal, index) => {
        const li = document.createElement("li");

        if (goal.done) {
            li.classList.add("done");
        }

        const name = document.createElement("span");
        name.textContent = goal.name;

        const complete = document.createElement("button");
        complete.textContent = goal.done ? "Undo" : "Done";

        complete.onclick = () => {
            goals[index].done = !goals[index].done;
            renderGoals();
        };

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.className = "delete";

        remove.onclick = () => {
            goals.splice(index, 1);
            renderGoals();
        };

        li.append(name, complete, remove);
        goalList.appendChild(li);
    });

    const completed = goals.filter(g => g.done).length;

    const progress = goals.length
        ? Math.round(completed / goals.length * 100)
        : 0;

    document.getElementById("total").textContent = goals.length;
    document.getElementById("completed").textContent = completed;
    document.getElementById("progress").textContent = progress + "%";
    document.getElementById("progressBar").value = progress;

    localStorage.setItem("zenGoals", JSON.stringify(goals));
}

goalForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = goalInput.value.trim();

    if (!name) return;

    goals.push({ name: name, done: false });
    goalInput.value = "";

    renderGoals();
});

renderGoals();

let tasks = JSON.parse(
    localStorage.getItem("zenTasks") || "[]"
);

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskPriority = document.getElementById("taskPriority");
const taskList = document.getElementById("taskList");
const taskDate = document.getElementById("taskDate");

const today = new Date();

taskDate.value = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

function renderTasks() {
    taskList.replaceChildren();

    const dailyTasks = tasks.filter(
        task => task.date === taskDate.value
    );

    tasks.forEach((task, index) => {
        if (task.date !== taskDate.value) return;

        const li = document.createElement("li");

        if (task.done) li.classList.add("done");

        const name = document.createElement("span");
        name.textContent = task.name;

        const priority = document.createElement("small");
        priority.textContent = task.priority;
        priority.className =
            "priority-" + task.priority.toLowerCase();

        const complete = document.createElement("button");
        complete.textContent = task.done ? "Undo" : "Done";

        complete.onclick = () => {
            tasks[index].done = !tasks[index].done;
            renderTasks();
        };

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.className = "delete";

        remove.onclick = () => {
            tasks.splice(index, 1);
            renderTasks();
        };

        li.append(name, priority, complete, remove);
        taskList.appendChild(li);
    });

    const completed = dailyTasks.filter(t => t.done).length;

    const progress = dailyTasks.length
        ? Math.round(completed / dailyTasks.length * 100)
        : 0;

    document.getElementById("taskStats").textContent =
        completed + " of " + dailyTasks.length + " completed";

    document.getElementById("taskProgress").value = progress;

    localStorage.setItem("zenTasks", JSON.stringify(tasks));
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = taskInput.value.trim();

    if (!name || !taskDate.value) return;

    tasks.push({
        name: name,
        priority: taskPriority.value,
        date: taskDate.value,
        done: false
    });

    taskInput.value = "";
    renderTasks();
});

taskDate.addEventListener("change", renderTasks);

renderTasks();
