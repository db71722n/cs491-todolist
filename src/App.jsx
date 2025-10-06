import React, { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Tile from './components/Tile.jsx';
import Card from './components/Card.jsx';
import Counter2 from './components/Counter2.jsx';
import Counter3 from './components/Counter3.jsx';
import Button from './components/Button.jsx';

// Task item component
const TaskItem = ({ task, onDelete }) => (
<li className="task-item">
<span>{task.text}</span>
{onDelete && (
<button className="delete-btn" onClick={() => onDelete(task.id)}>Delete</button>
)}
</li>
);

// ToDoList component
const ToDoList = () => {
const [tasks, setTasks] = useState([]);
const [newTask, setNewTask] = useState('');

const handleAdd = () => {
if (!newTask.trim()) return;
const task = { id: Date.now(), text: newTask.trim() };
setTasks(prev => [...prev, task]);
setNewTask('');
};

const handleDelete = (id) => {
setTasks(prev => prev.filter(t => t.id !== id));
};

const handleKeyPress = (e) => {
if (e.key === 'Enter') handleAdd();
};

return (
<div className="todolist-container">
<h2>My ToDo List</h2>
<div className="input-group">
<input
type="text"
placeholder="Write a task..."
value={newTask}
onChange={(e) => setNewTask(e.target.value)}
onKeyDown={handleKeyPress}
/>
<Button onClick={handleAdd}>+</Button>
</div>
<ul className="task-list">
{tasks.length === 0 ? (
<li className="empty">No tasks yet!</li>
) : (
tasks.map(task => (
<TaskItem key={task.id} task={task} onDelete={handleDelete} />
))
)}
</ul>
</div>
);
};

function App() {
const [count, setCount] = useState(0);

return (
<>
<Button variant="secondary">Primary</Button>

<div className="logo-container">
<a href="https://vite.dev" target="_blank">
<img src={viteLogo} className="logo" alt="Vite logo" />
</a>
<a href="https://react.dev" target="_blank">
<img src={reactLogo} className="logo react" alt="React logo" />
</a>
</div>

<h1>Vite + React Merged Project</h1>

<div className="card">
<button onClick={() => setCount((count) => count + 1)}>
count is {count}
</button>
<p>Edit <code>src/App.jsx</code> and save to test HMR</p>
</div>

<p className="read-the-docs">
Click on the Vite and React logos to learn more
</p>

<Tile>
<Card name="CC1" idd="1" />
<Card name="CC2" idd="2" />
</Tile>

<Counter2 />
<Counter3 />

{/* ToDoList Section */}
<ToDoList />
</>
);
}

export default App;