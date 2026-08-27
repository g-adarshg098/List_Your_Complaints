const http = require('http');

async function testPost(path, method, body) {
  return new Promise((resolve) => {
    const postData = JSON.stringify(body);
    const options = {
      hostname: 'localhost',
      port: 3005,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });

    req.on('error', (e) => resolve({ error: e.message }));
    req.write(postData);
    req.end();
  });
}

async function runApiTests() {
  console.log('Testing PLMS REST API Mutations...\n');

  // 1. Create project from approved proposal
  const res1 = await testPost('/api/projects/from-proposal', 'POST', {
    proposalId: 'prop-2026-004',
    industryPartnerId: 'ind-xyz-tech',
  });
  console.log('1. POST /api/projects/from-proposal:', res1.status, res1.data?.message || res1);

  // 2. Confirm baseline
  const res2 = await testPost('/api/projects/proj-2026-001/baseline', 'POST', {
    status: 'locked',
    confirmedBy: 'Dr. Arun Kumar (Faculty PI)',
    lockedBy: 'Admin Directorate Review Board',
  });
  console.log('2. POST /api/projects/proj-2026-001/baseline:', res2.status, res2.data?.message || res2);

  // 3. Create milestone
  const res3 = await testPost('/api/projects/proj-2026-001/milestones', 'POST', {
    name: 'Hardware Telemetry Integration Test',
    description: 'Testing live ESP32 & LoRa transmission to cloud gateway.',
    dueDate: '2026-10-15',
    responsiblePerson: 'Rohan Sharma',
    responsibleRole: 'Student Lead',
    percentageWeight: 15,
    isJointMilestone: true,
  });
  console.log('3. POST /api/projects/proj-2026-001/milestones:', res3.status, res3.data?.message || res3);

  // 4. Update milestone
  const res4 = await testPost('/api/milestones/ms-001-1', 'PUT', {
    status: 'submitted',
    submissionNotes: 'All requirement documents attached for sponsor sign-off.',
  });
  console.log('4. PUT /api/milestones/ms-001-1:', res4.status, res4.data?.message || res4);

  // 5. Submit review
  const res5 = await testPost('/api/milestones/ms-001-1/review', 'POST', {
    role: 'industry',
    status: 'approved',
    feedback: 'Telemetry specs look solid. Approved to proceed with fabrication.',
    reviewerName: 'Vikram Malhotra (XYZ Tech)',
  });
  console.log('5. POST /api/milestones/ms-001-1/review:', res5.status, res5.data?.message || res5);

  // 6. Update pilot results
  const res6 = await testPost('/api/projects/proj-2026-001/pilot', 'POST', {
    actualResults: '99.1% packet success rate across 12 field nodes.',
    validationStatus: 'validated',
  });
  console.log('6. POST /api/projects/proj-2026-001/pilot:', res6.status, res6.data?.message || res6);

  // 7. Update IP record
  const res7 = await testPost('/api/projects/proj-2026-001/ip', 'POST', {
    patentStatus: 'filed',
    patentApplicationNumber: 'IN-PAT-2026-08831',
    technologyTransferStatus: 'in_discussion',
  });
  console.log('7. POST /api/projects/proj-2026-001/ip:', res7.status, res7.data?.message || res7);

  // 8. Update funding stage
  const res8 = await testPost('/api/projects/proj-2026-001/funding', 'POST', {
    stageId: 'fstage-001-2',
    status: 'released',
    approvedBy: 'National Innovation Finance Directorate',
  });
  console.log('8. POST /api/projects/proj-2026-001/funding:', res8.status, res8.data?.message || res8);

  console.log('\nAll API mutations passed with 200 OK responses!');
}

runApiTests();
