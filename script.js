// Section 1: TODOs
// TODO: Register submissions from the user
// TODO: Store tasks in an array
// TODO: Render them into the table

// Section 2: App State Variables
let tasks = [];

// Section 3: Cached Element References
const taskForm = document.getElementById("taskForm");
const taskTable = document.getElementById("taskTable");

// Section 4: Functions and Event Listeners

// Handle form submission
function handleSubmission(event) {
  event.preventDefault();

  // Get form input values
  const taskName = document.getElementById('taskName').value;
  const taskDescription = document.getElementById('taskDescription').value;
  const taskDeadline = document.getElementById('taskDeadline').value;

  // Validate
  if (!taskName || !taskDeadline) {
    alert('Task name and deadline are required!');
    return;
  }

  // Update array
  tasks.push({ 
    name: taskName, 
    description: taskDescription, 
    deadline: taskDeadline, 
    completed: false 
  });

  // Clear form after submission
  taskForm.reset();

  // Render updated list
  render();
}

// Render tasks into the table
function render() {
  taskTable.innerHTML = tasks.map((task, index) => `
    <tr ${task.completed ? 'style="text-decoration: line-through; color: gray;"' : ''}>
      <td>${task.name}</td>
      <td>${task.description}</td>
      <td>${task.deadline}</td>
      <td><button onclick="markTaskComplete(${index})">Complete</button></td>
      <td><button onclick="removeTask(${index})">Remove</button></td>
    </tr>
  `).join('');
}

// Mark task as complete
function markTaskComplete(index) {
  tasks[index].completed = true;
  render();
}

// Remove task
function removeTask(index) {
  tasks.splice(index, 1);
  render();
}

// Initialize the app
function init() {
  taskTable.innerHTML = '';
  tasks = [];
  render();
}

// Add event listener
taskForm.addEventListener('submit', handleSubmission);

// Call init when page loads
init();
