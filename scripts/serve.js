import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const directory = new URL(process.argv[2] === 'dist' ? '../dist/' : '../src/', import.meta.url);
const port = Number(process.env.PORT || 4173);
const contentTypes = { html: 'text/html', css: 'text/css', js: 'text/javascript' };

createServer(async (request, response) => {
  const path = request.url.split('?')[0];
  const file = path === '/' ? 'index.html' : path.slice(1);
  if (!/^[a-z0-9-]+\.(html|css|js)$/.test(file)) {
    response.writeHead(404).end();
    return;
  }

  try {
    const body = await readFile(new URL(file, directory));
    const contentType = contentTypes[file.split('.').pop()];
    response.writeHead(200, { 'Content-Type': `${contentType}; charset=utf-8` }).end(body);
  } catch (error) {
    if (error.code !== 'ENOENT') console.error(error);
    response.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`打开 http://127.0.0.1:${port}`);
});
