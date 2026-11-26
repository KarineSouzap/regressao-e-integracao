async function mostrarTarefas() {
    const resposta = await fetch('http://localhost:3000/tarefas');
    const tarefas = await resposta.json();

    const lista = document.getElementById('lista');
    lista.innerHTML = '';

    tarefas.forEach(function(tarefa) {
        const item = document.createElement('li');
        const botao = document.createElement('button');

        item.textContent = tarefa.titulo;

        if (tarefa.concluida) {
            item.className = 'concluida';
            botao.textContent = 'Concluída';
            botao.disabled = true;

        } else {
            botao.textContent = 'Concluir';
            botao.addEventListener('click', function() {
                concluirTarefa(tarefa.id);
            });
        }
        const botaoDeletar = document.createElement('button');
        botaoDeletar.textContent = 'Deletar';
        
        

        botaoDeletar.addEventListener('click', function() {
            deletarTarefa(tarefa.id);
        });

        item.appendChild(botao);
        item.appendChild(botaoDeletar);
        lista.appendChild(item);
    });
}
async function concluirTarefa(id) {
    await fetch('http://localhost:3000/tarefas/' + id, {
        method: 'PUT'

    });
    mostrarTarefas();
    
}

async function criarTarefa() {
    const titulo = document.getElementById('titulo').value;

    if (titulo.trim() === '') {
        alert('Digite uma tarefa');
        return;
    }

    await fetch('http://localhost:3000/tarefas', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ titulo: titulo })
    });

    document.getElementById('titulo').value = '';
    mostrarTarefas();
}

async function deletarTarefa(id) {
    await fetch('http://localhost:3000/tarefas/' + id, {
        method: 'DELETE'
    });

    mostrarTarefas();
}

document.getElementById('adicionar').addEventListener('click', criarTarefa);

mostrarTarefas();