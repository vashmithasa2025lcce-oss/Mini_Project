
import React, { useState } from 'react';

function App() {

    const [task, setTask] = useState('');
    const [tasks, setTasks] = useState([]);

    // Add task
    const addTask = (e) => {
        e.preventDefault();

        if (task.trim() === '') {
            alert('Please enter a task!');
            return;
        }

        setTasks([...tasks, {
            id: Date.now(),
            text: task,
            completed: false
        }]);

        setTask('');
    };

    // Delete task
    const deleteTask = (id) => {
        setTasks(tasks.filter((item) => item.id !== id));
    };

    // Mark task as completed
    const completeTask = (id) => {
        setTasks(
            tasks.map((item) =>
                item.id === id
                    ? { ...item, completed: !item.completed }
                    : item
            )
        );
    };

    return (
        <div>
            <h1>My Todo List</h1>

            <form onSubmit={addTask}>
                <input
                    type="text"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="Enter your task"
                />

                <button type="submit">Add Task</button>
            </form>

            <h2>My Tasks</h2>

            <ul>
                {tasks.map((item) => (
                    <li key={item.id}>
                        <span
                            onClick={() => completeTask(item.id)}
                            style={{
                                textDecoration: item.completed
                                    ? 'line-through'
                                    : 'none',
                                cursor: 'pointer'
                            }}
                        >
                            {item.text}
                        </span>

                        <button onClick={() => deleteTask(item.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>

            <h3>Total Tasks: {tasks.length}</h3>

        </div>
    );
}

export default App;
