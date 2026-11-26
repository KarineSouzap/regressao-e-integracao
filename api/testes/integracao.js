
import http from 'k6/http';
import { check, group } from 'k6';

export const options = {
    vus: 1,
    iterations: 1
};

const URL = 'http://localhost:3000';

export default function () {

    group('Testes de Integração', function () {

        // Teste 1: Cadastrar tarefa
        const cadastro = http.post(
            `${URL}/tarefas`,
            JSON.stringify({
                titulo: 'Tarefa criada pelo Grafana k6'
            }),
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        check(cadastro, {
            'Cadastro retorna status 201':
                (r) => r.status === 201,

            'Cadastro retorna o título correto':
                (r) => r.json('titulo') ===
                    'Tarefa criada pelo Grafana k6'
        });

        const id = cadastro.json('id');

        // Teste 2: Consultar tarefa cadastrada
        const consulta = http.get(`${URL}/tarefas/${id}`);

        check(consulta, {
            'Consulta retorna status 200':
                (r) => r.status === 200,

            'Tarefa cadastrada foi encontrada':
                (r) => r.json('id') === id
        });

        // Teste 3: Verificar cadastro sem título
        const cadastroInvalido = http.post(
            `${URL}/tarefas`,
            JSON.stringify({
                titulo: ''
            }),
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        check(cadastroInvalido, {
            'Cadastro vazio retorna status 400':
                (r) => r.status === 400
        });

        // Teste 4: Excluir tarefa cadastrada
        const exclusao = http.del(`${URL}/tarefas/${id}`);

        check(exclusao, {
            'Exclusão retorna status 200':
                (r) => r.status === 200
        });

        // Teste 5: Confirmar exclusão
        const verificacao = http.get(`${URL}/tarefas/${id}`);

        check(verificacao, {
            'Tarefa excluída retorna status 404':
                (r) => r.status === 404
        });

    });
}
