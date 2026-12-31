import { check, sleep } from 'k6';
import http from 'k6/http';

export const options = {
  stages: [
    { duration: '10s', target: 10 }, // warm up
    { duration: '10s', target: 30 }, // more customers arrive
    { duration: '20s', target: 30 }, // stay busy
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<200'], // 95 of 100 requests must finish within 200 ms
    http_req_failed: ['rate<0.01'],
    checks: ['rate==1'], // every answer must be correct, not only fast
  },
};

export default function () {
  const customer = Math.floor(Math.random() * 5000);
  const response = http.get(`http://127.0.0.1:3000/customers/${customer}/summary`);
  check(response, {
    'status is 200': (r) => r.status === 200,
    'counts all 200 orders': (r) => r.json().orders === 200,
    'has a total': (r) => r.json().spent > 0,
  });
  sleep(0.5);
}
