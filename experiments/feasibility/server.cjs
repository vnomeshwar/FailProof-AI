const { readFileSync } = require('node:fs');
const { createServer } = require('node:http');
const { join } = require('node:path');

const builds = { 'build-A': 4173, 'build-B': 4174 };
const host = '127.0.0.1';

function createNotesServer(build) {
  if (!Object.hasOwn(builds, build)) throw new Error(`Unknown fixture build: ${build}`);
  const page = readFileSync(join(__dirname, 'notes.html'), 'utf8')
    .replaceAll('{{BUILD_ID}}', build);
  return createServer((request, response) => {
    if (request.method !== 'GET' || request.url !== '/') {
      response.writeHead(404).end();
      return;
    }

    response.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Type': 'text/html; charset=utf-8',
    }).end(page);
  });
}

if (require.main === module) {
  const build = process.argv[2];
  if (!Object.hasOwn(builds, build)) {
    console.error('Usage: node server.cjs build-A|build-B');
    process.exit(1);
  }

  createNotesServer(build).listen(builds[build], host, () => {
    console.log(`${build} listening on http://${host}:${builds[build]}/`);
  });
}

module.exports = { builds, createNotesServer, host };
