// Local preview server for dist/. Run "npm run build" first.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const port = 3000;

createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  const name = pathname === '/' ? 'index.html' : pathname.slice(1);
  try {
    // Only plain file names are served, never paths into other folders.
    if (!/^[\w-]+\.\w+$/.test(name)) throw new Error('Not allowed');
    const body = await readFile(`dist/${name}`);
    response.writeHead(200, { 'Content-Type': types[extname(name)] ?? 'text/plain' });
    response.end(body);
  } catch {
    response.writeHead(404);
    response.end('Not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`Open http://localhost:${port}`));
