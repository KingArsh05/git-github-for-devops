const button = document.getElementById('click-me');
const heading = document.getElementById('main-heading');

// Example feature: change color
button.addEventListener('click', () => {
  heading.style.color = heading.style.color === 'red' ? '#343a40' : 'red';
  console.log("Button was clicked! Heading color changed.");
});

// Todo List feature
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');
  li.textContent = taskText;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'X';
  deleteBtn.className = 'delete-btn';
  deleteBtn.onclick = function() {
    taskList.removeChild(li);
  };

  li.appendChild(deleteBtn);
  taskList.appendChild(li);
  taskInput.value = '';
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    addTask();
  }
});

console.log("Hello World")