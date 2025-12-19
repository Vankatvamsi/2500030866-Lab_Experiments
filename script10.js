// --- 1. State Management ---
const taskList = document.getElementById('taskList');
const errorBox = document.getElementById('error-box');
// Skill: Browser Storage (Load initial state)
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// --- 2. Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    renderTasks();
    // apply saved visibility
    const saved = localStorage.getItem('tasksVisible');
    const visible = saved === null ? true : saved === 'true';
    applyTasksVisibility(visible);
    const toggleBtn = document.getElementById('toggleTasksBtn');
    if(toggleBtn){
        toggleBtn.addEventListener('click', () => {
            const currently = taskList.style.display !== 'none';
            applyTasksVisibility(!currently);
            localStorage.setItem('tasksVisible', String(!currently));
        });
    }
});

// --- 3. Event Listeners ---
document.getElementById('addBtn').addEventListener('click', addTask);
document.getElementById('fetchBtn').addEventListener('click', fetchExternalTasks);
document.getElementById('theme-toggle').addEventListener('change', toggleTheme);

// --- 4. DOM Manipulation Functions ---

function renderTasks() {
    taskList.innerHTML = '';
    
    // Filter logic
    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'completed') return task.completed;
        if (currentFilter === 'pending') return !task.completed;
        return true;
    });

    filteredTasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');

        li.innerHTML = `
            <span onclick="toggleComplete(${index})">${task.title}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">X</button>
        `;
        taskList.appendChild(li);
    });
}

function addTask() {
    const input = document.getElementById('taskInput');
    const title = input.value.trim();
    
    if (title === '') {
        displayError("Task cannot be empty!");
        return;
    }

    const newTask = { title: title, completed: false };
    tasks.push(newTask);
    saveTasks(); // Skill: Browser Storage (Save)
    renderTasks();
    input.value = '';
    clearError();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function filterTasks(filterType) {
    currentFilter = filterType;
    renderTasks();
}

// Show/hide helpers
function applyTasksVisibility(show){
    const toggleBtn = document.getElementById('toggleTasksBtn');
    if(show){
        taskList.style.display = '';
        if(toggleBtn){ toggleBtn.textContent = 'Hide Tasks'; toggleBtn.setAttribute('aria-pressed','true'); }
    } else {
        taskList.style.display = 'none';
        if(toggleBtn){ toggleBtn.textContent = 'Show Tasks'; toggleBtn.setAttribute('aria-pressed','false'); }
    }
}

// --- 5. Browser Storage Functions ---

function saveTasks() {
    // Skill: Browser Storage (Persist Data)
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function toggleTheme(e) {
    const isDark = e.target.checked;
    document.body.classList.toggle('dark-mode', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.getElementById('theme-toggle').checked = true;
    }
}

// --- 6. Fetch API & Error Handling ---

// Skill: Third-party data fetching
async function fetchExternalTasks() {
    clearError();
    const apiUrl = 'https://jsonplaceholder.typicode.com/todos?_limit=3';

    try {
        const response = await fetch(apiUrl);

        // Skill: Exception Handling (Check HTTP status)
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        
        // Merge external data into our local task list
        const externalTasks = data.map(t => ({ title: `(Ext) ${t.title}`, completed: t.completed }));
        tasks = [...tasks, ...externalTasks];
        
        saveTasks();
        renderTasks();

    } catch (error) {
        // Skill: Exception Handling (UI Feedback)
        console.error('Fetch error:', error);
        displayError(`Failed to load data: ${error.message}`);
    }
}

// Helper to show errors in the DOM
function displayError(message) {
    errorBox.textContent = message;
    errorBox.style.display = 'block';
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        errorBox.style.display = 'none';
    }, 3000);
}

function clearError() {
    errorBox.style.display = 'none';
    errorBox.textContent = '';
}