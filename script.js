document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('todoInput');
    const addBtn = document.getElementById('addBtn');
    const list = document.getElementById('todoList');

    // Load todos from local storage
    const savedTodos = JSON.parse(localStorage.getItem('todos')) || [];
    savedTodos.forEach(todo => renderTodo(todo));

    addBtn.addEventListener('click', () => {
        const text = input.value.trim();
        if (text) {
            const todo = { text, completed: false, id: Date.now() };
            savedTodos.push(todo);
            saveTodos();
            renderTodo(todo);
            input.value = '';
        }
    });

    function renderTodo(todo) {
        const li = document.createElement('li');
        li.dataset.id = todo.id;
        if (todo.completed) li.classList.add('completed');

        const span = document.createElement('span');
        span.textContent = todo.text;
        span.addEventListener('click', () => {
            todo.completed = !todo.completed;
            saveTodos();
            li.classList.toggle('completed');
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'X';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => {
            const index = savedTodos.findIndex(t => t.id === todo.id);
            if (index > -1) {
                savedTodos.splice(index, 1);
                saveTodos();
                li.remove();
            }
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    }

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(savedTodos));
    }
});