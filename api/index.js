const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../site')));

let tarefas = [
    { id: 1, titulo: 'Estudar JavaScript', concluida: false },
    { id: 2, titulo: 'Aprender Grafana k6', concluida: false },
    { id: 3, titulo: 'Desenvolver uma API', concluida: false }
];

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../site/index.html'));
});

app.get('/tarefas', (req, res) => {
    res.json(tarefas);
});

app.get('/tarefas/:id', (req, res) => {
    const tarefa = tarefas.find(t => t.id == req.params.id);

    if (!tarefa) {
        return res.status(404).json({ erro: 'Tarefa não encontrada' });
    }

    res.json(tarefa);
});

app.put('/tarefas/:id', (req, res) => {
    const id = Number(req.params.id);

    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) {
        return res.status(404).json({ erro: 'Tarefa não encontrada' });
    }
    tarefa.concluida = true;
    res.json(tarefa);
    
})

app.post('/tarefas', (req, res) => {
    const tarefa = {
        id: Date.now(),
        titulo: req.body.titulo,
        concluida: false
    };

    tarefas.push(tarefa);

    res.json(tarefa);
});

app.delete('/tarefas/:id', (req, res) => {
    const id = Number(req.params.id);

    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) {
        return res.status(404).json({ erro: 'Tarefa não encontrada' });
    }

    tarefas = tarefas.filter(t => t.id !== id);

    res.json({ mensagem: 'Tarefa excluída!' });
});

app.listen(3000, () => {
    console.log('Servidor online http://localhost:3000/');
});