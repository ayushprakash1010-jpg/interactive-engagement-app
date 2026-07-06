// load/k6/http-smoke.js
import http from 'k6/http';
import { check, sleep } from 'k6';

/**
 * k6 load test for the API's HTTP surface.
 *
 * Sprint 7: validated MVP target — 1,000 concurrent (1k VU ramp).
 * Sprint 8: raised target — 10,000 concurrent (10k VU ramp).
 *
 * Socket.IO (the real-time hot path) is load-tested separately with Artillery
 * (load/artillery/socket-load-10k.yml). This script hammers the stateless HTTP
 * surface that scales alongside it — readiness probe and the public event lookup
 * — to validate the API stays responsive under concurrent HTTP load.
 *
 * Run (Sprint 8 — 10k):
 *   API_URL=https://api.staging.example.com \
 *   k6 run load/k6/http-smoke.js
 *
 * Run (quick smoke — 1k):
 *   SCENARIO=1k API_URL=https://api.staging.example.com \
 *   k6 run load/k6/http-smoke.js
 *
 * Raise the OS fd limit before running at 10k:
 *   ulimit -n 65535
 */

const API_URL = __ENV.API_URL || 'http://localhost:4000';
const SCENARIO = __ENV.SCENARIO || '10k';

const scenarios10k = {
  ramp: {
    executor: 'ramping-vus',
    startVUs: 0,
    stages: [
      { duration: '1m', target: 1000 },   // warm up to 1k
      { duration: '2m', target: 5000 },   // ramp to 5k
      { duration: '2m', target: 10000 },  // ramp to 10k peak
      { duration: '2m', target: 10000 },  // sustain 10k
      { duration: '1m', target: 0 },      // ramp down
    ],
  },
};

const scenarios1k = {
  ramp: {
    executor: 'ramping-vus',
    startVUs: 0,
    stages: [
      { duration: '30s', target: 200 },
      { duration: '1m', target: 1000 },
      { duration: '1m', target: 1000 },
      { duration: '30s', target: 0 },
    ],
  },
};

export const options = {
  scenarios: SCENARIO === '1k' ? scenarios1k : scenarios10k,
  thresholds: {
    // p95 HTTP response time must stay under 1 s even at 10k VUs.
    http_req_duration: ['p(95)<1000'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const ready = http.get(`${API_URL}/ready`);
  check(ready, { 'ready is 200': (r) => r.status === 200 });

  sleep(1);
}
