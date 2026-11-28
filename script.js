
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
