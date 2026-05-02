const isLocalFrontend =
    window.location.protocol === "file:" ||
    ["localhost", "127.0.0.1"].includes(window.location.hostname);

const BASE_URL =
    window.API_BASE_URL ||
    (isLocalFrontend ? "http://localhost:5000/api" : `${window.location.origin}/api`);

let taskArray = [];

const token = localStorage.getItem("token");
if (!token) {
    window.location.href = "login.html";
}

// =======================
// FETCH TASKS FROM DB
// =======================
async function fetchTasks() {
    try {
        const res = await fetch(`${BASE_URL}/tasks`);
        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || "Unable to fetch tasks");
        }

        taskArray = data;
        renderTasks(taskArray);
        updateChart();
    } catch (err) {
        console.error("Fetch error:", err);
    }
}

// =======================
// ADD TASK (API)
// =======================
document.getElementById("task-form").addEventListener("submit", async function (event) {
    event.preventDefault();

    const title = document.getElementById("task-title").value;
    const priority = document.getElementById("task-priority").value;
    const dueDate = document.getElementById("task-date").value;
    const projectId = document.getElementById("project-select").value;

    try {
        const res = await fetch(`${BASE_URL}/tasks`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title,
                priority,
                dueDate,
                projectId,
                status: "pending"
            })
        });

        if (!res.ok) {
            const data = await res.json();
            alert(data.message || "Task creation failed");
            return;
        }

        this.reset();
        fetchTasks();

    } catch (err) {
        console.error("Add error:", err);
        alert("Error connecting to server");
    }
});

// =======================
// DELETE TASK
// =======================
async function deleteTask(id) {
    try {
        await fetch(`${BASE_URL}/tasks/${id}`, {
            method: "DELETE"
        });
        fetchTasks();
    } catch (err) {
        console.error("Delete error:", err);
    }
}

// =======================
// UPDATE TASK STATUS
// =======================
async function updateTask(id, status) {
    try {
        await fetch(`${BASE_URL}/tasks/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status })
        });
        fetchTasks();
    } catch (err) {
        console.error("Update error:", err);
    }
}

// =======================
// RENDER TASKS
// =======================
function renderTasks(tasks) {
    const recentTasks = document.getElementById("recent-tasks");
    recentTasks.innerHTML = "";

    if (tasks.length === 0) {
        recentTasks.innerHTML = "<p>No tasks available</p>";
        return;
    }

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = "task-item";

        const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "";

        li.innerHTML = `
            ${task.title} - ${task.priority} - ${task.status} - ${dueDate}

            <button onclick="updateTask('${task._id}', 'completed')">Done</button>
            <button onclick="deleteTask('${task._id}')">Delete</button>
        `;

        recentTasks.appendChild(li);
    });
}

// =======================
// SORT (HEAP SORT)
// =======================
function heapify(arr, n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    function priorityValue(p) {
        return { high: 3, medium: 2, low: 1 }[p] || 0;
    }

    if (left < n && priorityValue(arr[left].priority) > priorityValue(arr[largest].priority)) {
        largest = left;
    }

    if (right < n && priorityValue(arr[right].priority) > priorityValue(arr[largest].priority)) {
        largest = right;
    }

    if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        heapify(arr, n, largest);
    }
}

function heapSort(arr) {
    const n = arr.length;

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }

    for (let i = n - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        heapify(arr, i, 0);
    }
}

// Sort button
document.getElementById("sort-tasks-btn").addEventListener("click", function () {
    heapSort(taskArray);
    renderTasks(taskArray);
});

// =======================
// CHART.JS
// =======================
const ctx = document.getElementById("taskChart").getContext("2d");

const taskChart = new Chart(ctx, {
    type: "pie",
    data: {
        labels: ["High", "Medium", "Low"],
        datasets: [{
            data: [0, 0, 0],
            backgroundColor: ["#ff6384", "#36a2eb", "#cc65fe"]
        }]
    }
});

// Update chart
function updateChart() {
    const high = taskArray.filter(t => t.priority === "high").length;
    const medium = taskArray.filter(t => t.priority === "medium").length;
    const low = taskArray.filter(t => t.priority === "low").length;

    taskChart.data.datasets[0].data = [high, medium, low];
    taskChart.update();
}

// =======================
// PROJECTS
// =======================
async function fetchProjects() {
    const projectSelect = document.getElementById("project-select");
    if (!projectSelect) return;

    try {
        const res = await fetch(`${BASE_URL}/projects`);
        const projects = await res.json();

        if (!res.ok) {
            throw new Error(projects.message || "Unable to fetch projects");
        }

        projectSelect.innerHTML = "";

        if (projects.length === 0) {
            const option = document.createElement("option");
            option.value = "";
            option.textContent = "No projects available";
            projectSelect.appendChild(option);
            return;
        }

        projects.forEach((project) => {
            const option = document.createElement("option");
            option.value = project._id;
            option.textContent = project.name;
            projectSelect.appendChild(option);
        });
    } catch (err) {
        console.error("Project fetch error:", err);
    }
}

async function createProject() {
    const projectInput = document.getElementById("project-name");
    const name = projectInput.value.trim();

    if (!name) {
        alert("Please enter a project name");
        return;
    }

    try {
        const res = await fetch(`${BASE_URL}/projects`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.message || "Project creation failed");
            return;
        }

        projectInput.value = "";
        fetchProjects();
    } catch (err) {
        console.error("Project create error:", err);
        alert("Error connecting to server");
    }
}

// =======================
// INITIAL LOAD
// =======================
window.onload = () => {
    const signoutBtn = document.getElementById("signout-btn");
    if (signoutBtn) {
        signoutBtn.addEventListener("click", signOut);
    }

    fetchTasks();
    fetchProjects();
    checkRoleUI();
};

function signOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "login.html";
}

function checkRoleUI() {
    const role = localStorage.getItem("role");

    // If not admin, hide admin features.
    if (role !== "admin") {

        // Hide project input
        const projectInput = document.getElementById("project-name");
        if (projectInput) projectInput.style.display = "none";

        // Hide create project button
        const createBtn = document.querySelector("button[onclick='createProject()']");
        if (createBtn) createBtn.style.display = "none";

        // Hide task form
        const taskForm = document.getElementById("task-form");
        if (taskForm) taskForm.style.display = "none";
    }
}
