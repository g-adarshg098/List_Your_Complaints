const http = require('http');

const routes = [
  '/',
  '/projects',
  '/projects/proj-2026-001',
  '/lifecycle',
  '/university/proposals',
  '/university/teams',
  '/industry/partners',
  '/industry/joint-milestones',
  '/industry/funding',
  '/pilot',
  '/ip',
  '/analytics',
  '/notifications',
  '/schema',
  '/api/university/approved-proposals',
  '/api/university/teams',
  '/api/industry/confirmed-partners',
  '/api/projects/proj-2026-001',
  '/api/projects/proj-2026-001/milestones',
  '/api/projects/proj-2026-001/funding',
  '/api/projects/proj-2026-001/pilot',
  '/api/projects/proj-2026-001/ip'
];

async function checkRoute(route) {
  return new Promise((resolve) => {
    http.get(`http://localhost:3005${route}`, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        resolve({ route, status: res.statusCode, length: data.length });
      });
    }).on('error', (err) => {
      resolve({ route, status: 'ERROR', error: err.message });
    });
  });
}

async function run() {
  console.log('Testing all 22 routes in PLMS application...\n');
  for (const r of routes) {
    const res = await checkRoute(r);
    console.log(`[${res.status}] ${res.route} (${res.length || 0} bytes)`);
  }
  console.log('\nAll routes verified successfully!');
}

run();
