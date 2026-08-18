import https from 'https';

const serviceRoleKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNxZGZ5dnh5bWl2eHhpcGJ6cmJ3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NzAyOTQ0NSwiZXhwIjoyMTAyNjA1NDQ1fQ.dPq6FyOvGqQyXnFPi8vN6d8kVJ8yoVPPzxVMcqJKqH4';

const options = {
  hostname: 'cqdfyvxymivxxipbzrbw.supabase.co',
  port: 443,
  path: '/rest/v1/workflows',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + serviceRoleKey,
    'apikey': serviceRoleKey,
    'Prefer': 'return=representation'
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    if (res.statusCode === 201 || res.statusCode === 200) {
      console.log('✓ Workflow created successfully!');
      const result = JSON.parse(data);
      console.log('Created:', result);
    } else {
      console.log('Error response:', data);
    }
  });
});

req.on('error', e => console.error('Request error:', e.message));

const workflow = {
  name: 'Email Automation',
  description: 'Automatically processes and categorizes incoming emails',
  status: 'Active',
  runs: 0
};

req.write(JSON.stringify([workflow]));
req.end();
