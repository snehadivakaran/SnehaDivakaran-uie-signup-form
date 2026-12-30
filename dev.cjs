const { spawn } = require('node:child_process');
const { get } = require('node:http');
const { join } = require('node:path');

const root = __dirname;
const api = spawn(process.execPath, [join(root, 'mock-api', 'server.cjs')], {
  cwd: root,
  stdio: 'inherit',
});
let angular;
let shuttingDown = false;

const children = [api];

function shutdown(exitCode) {
  if (shuttingDown) {
    return;
  }
  shuttingDown = true;
  process.exitCode = exitCode;
  for (const child of children) {
    if (child && child.exitCode === null) {
      child.kill('SIGTERM');
    }
  }
}

function waitForApi() {
  return new Promise((resolve, reject) => {
    let attempts = 0;

    function retry() {
      attempts += 1;
      if (attempts >= 40 || shuttingDown) {
        reject(new Error('Mock API did not start on http://127.0.0.1:3001.'));
        return;
      }
      setTimeout(check, 250);
    }

    function check() {
      if (shuttingDown) {
        reject(new Error('Development startup was interrupted.'));
        return;
      }

      const request = get('http://127.0.0.1:3001/api/customers', (response) => {
        response.resume();
        if (response.statusCode === 200) {
          resolve();
        } else {
          retry();
        }
      });
      request.on('error', retry);
    }

    check();
  });
}

api.on('error', (error) => {
  console.error('Could not start the mock API:', error);
  shutdown(1);
});
api.on('exit', (code) => {
  if (!shuttingDown) {
    console.error(`Mock API stopped unexpectedly with exit code ${code}.`);
    shutdown(code || 1);
  }
});

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

waitForApi()
  .then(() => {
    if (shuttingDown) {
      return;
    }

    angular = spawn(
      process.execPath,
      [require.resolve('@angular/cli/bin/ng.js'), 'serve', '--proxy-config', 'proxy.conf.json'],
      { cwd: root, stdio: 'inherit' },
    );
    children.push(angular);
    angular.on('error', (error) => {
      console.error('Could not start the Angular development server:', error);
      shutdown(1);
    });
    angular.on('exit', (code) => shutdown(code || 0));
  })
  .catch((error) => {
    console.error(error.message);
    shutdown(1);
  });
