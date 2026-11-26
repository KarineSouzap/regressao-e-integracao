
import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  stages: [
    { duration: '15s', target: 50 },
    { duration: '30s', target: 75 },
    { duration: '15s', target: 100 },
    { duration: '30s', target: 100 },
    { duration: '15s', target: 0   },
  ],
};

export default function () {
  const resposta = http.get('https://testes-api-k6.onrender.com/tarefas');

  check(resposta, {
    'Status 200': (r) => r.status === 200,
  });

  sleep(1);
}