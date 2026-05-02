const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const message = document.getElementById('message');
const emptyState = document.getElementById('emptyState');
const totalCount = document.getElementById('totalCount');
const doneCount = document.getElementById('doneCount');
const pendingCount = document.getElementById('pendingCount');

let tasks = JSON.parse(localStorage.getItem('tarefasInteligentes')) || [];

function saveTasks() {
    localStorage.setItem('tarefasInteligentes', JSON.stringify(tasks));
}

function showMessage(text) {
    message.textContent = text;

    setTimeout(() => {
        if (message.textContent === text) {
            message.textContent = '';
        }
    }, 2500);
}

function updateStats() {
    const total = tasks.length;
    const done = tasks.filter(task => task.completed).length;

    totalCount.textContent = total;
    doneCount.textContent = done;
    pendingCount.textContent = total - done;

    emptyState.style.display = total === 0 ? 'block' : 'none';
}

function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <div class="task-main">
                <input class="task-check" type="checkbox"
                    ${task.completed ? 'checked' : ''}
                    aria-label="Marcar tarefa como concluída">
                <span class="task-text"></span>
            </div>

            <div class="task-actions">
                <button class="delete-btn" aria-label="Excluir tarefa">
                    Excluir
                </button>
            </div>
        `;

        li.querySelector('.task-text').textContent = task.text;

        li.querySelector('.task-check').addEventListener('change', () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        li.querySelector('.delete-btn').addEventListener('click', () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        taskList.appendChild(li);
    });

    updateStats();
}

function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
        showMessage('Digite uma tarefa antes de adicionar.');
        return;
    }

    tasks.push({ text, completed: false });

    saveTasks();
    renderTasks();

    taskInput.value = '';
    taskInput.focus();
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});

renderTasks();