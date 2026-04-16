const express = require('express');
const app = express();

app.use(express.json());

const PORT = 3000;
let tasks = [];
let nextId = 1;
//post task(create task)
app.post('/tasks', (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ error: "Title do!" });
    }

    const newTask = {
        id: nextId++,
        title: title
    };

    tasks.push(newTask);

    res.status(201).json({ message: "Task ban gaya!", task: newTask });
});
// get task(read task)
app.get('/tasks', (req, res) => {
    res.status(200).json({ tasks: tasks });
});

app.get('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ error: "Task nahi mila!" });
    }

    res.status(200).json({ task: task });
});
//put task(update task)
app.put('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ error: "Title do!" });
    }

    const taskIndex = tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({ error: "Task nahi mila!" });
    }

    tasks[taskIndex].title = title;

    res.status(200).json({ message: "Task update ho gaya!", task: tasks[taskIndex] });
});
//delete task(delete task)
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const taskIndex = tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({ error: "Task nahi mila!" });
    }

    tasks.splice(taskIndex, 1);

    res.status(200).json({ message: "Task delete ho gaya!" });
});
//server listen
app.listen(PORT, () => {
    console.log(`Server chal raha hai port ${PORT} pe`);
});