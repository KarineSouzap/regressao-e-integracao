
import http from 'k6/http';
import { check, group } from 'k6';

export const options = {
    vus: 1,
    iterations: 1
};

const URL = 'http://localhost:3000';

export default function () {

    group('Testes de Regressão', function () {

        // Teste 1: Listar tarefas
        const lista = http.get(`${URL}/tarefas`);

        check(lista, {
            'Listagem retorna status 200': (r) => r.status === 200,
            'Listagem retorna JSON': (r) =>
                r.headers['Content-Type'].includes('application/json')
        });

        // Teste 2: Buscar tarefa pelo ID
        const busca = http.get(`${URL}/tarefas/1`);

        check(busca, {
            'Busca retorna status 200': (r) => r.status === 200,
            'Tarefa possui título': (r) =>
                r.json('titulo') === 'Estudar JavaScript'
        });

        // Teste 3: Excluir tarefa
        const exclusao = http.del(`${URL}/tarefas/3`);

        check(exclusao, {
            'Exclusão retorna status 200': (r) => r.status === 200,
            'Mensagem de exclusão correta': (r) =>
                r.json('mensagem') === 'Tarefa excluída!'
        });

        // Teste 4: Verificar se a tarefa foi removida
        const verificacao = http.get(`${URL}/tarefas/3`);

        check(verificacao, {
            'Tarefa excluída não deve ser encontrada':
                (r) => r.status === 404
        });

    });
}
