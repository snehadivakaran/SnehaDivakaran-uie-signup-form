const { randomUUID } = require('node:crypto');
const { createServer } = require('node:http');
const { readFile, writeFile } = require('node:fs/promises');
const { join } = require('node:path');

const port = Number(process.env.MOCK_API_PORT || 3001);
const databaseFile = join(__dirname, 'customers.json');
const maxBodyBytes = 16 * 1024;
let writeQueue = Promise.resolve();

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(data));
}

async function readCustomers() {
  const content = await readFile(databaseFile, 'utf8');
  const customers = JSON.parse(content);
  if (!Array.isArray(customers)) {
    throw new Error('Customer database must contain a JSON array.');
  }
  return customers;
}

async function readRequestBody(request) {
  const chunks = [];
  let bytes = 0;

  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes > maxBodyBytes) {
      const error = new Error('Request body is too large.');
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    const error = new Error('Request body must be valid JSON.');
    error.statusCode = 400;
    throw error;
  }
}

function validateCustomer(body) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return null;
  }

  const { firstName, lastName, email } = body;
  if (
    typeof firstName !== 'string' ||
    typeof lastName !== 'string' ||
    typeof email !== 'string' ||
    !firstName.trim() ||
    !lastName.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return null;
  }

  return {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim(),
  };
}

async function addCustomer(details) {
  let createdCustomer;
  const operation = writeQueue.then(async () => {
    const customers = await readCustomers();
    createdCustomer = {
      id: randomUUID(),
      ...details,
      createdAt: new Date().toISOString(),
    };
    customers.push(createdCustomer);
    await writeFile(databaseFile, `${JSON.stringify(customers, null, 2)}\n`, 'utf8');
  });

  writeQueue = operation.catch(() => {});
  await operation;
  return createdCustomer;
}

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, `http://${request.headers.host || 'localhost'}`).pathname;
  if (pathname !== '/api/customers') {
    sendJson(response, 404, { error: 'Endpoint not found.' });
    return;
  }

  try {
    if (request.method === 'GET') {
      await writeQueue;
      sendJson(response, 200, await readCustomers());
      return;
    }

    if (request.method === 'POST') {
      const details = validateCustomer(await readRequestBody(request));
      if (!details) {
        sendJson(response, 400, { error: 'First name, last name, and a valid email address are required.' });
        return;
      }

      sendJson(response, 200, await addCustomer(details));
      return;
    }

    response.setHeader('allow', 'GET, POST');
    sendJson(response, 405, { error: 'Method not allowed.' });
  } catch (error) {
    if (response.headersSent || response.destroyed) {
      console.error('Mock API request failed:', error);
      return;
    }
    const statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500;
    if (statusCode === 500) {
      console.error('Mock API request failed:', error);
    }
    sendJson(response, statusCode, { error: error.message || 'Internal server error.' });
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Mock customer API listening at http://127.0.0.1:${port}/api/customers`);
});
