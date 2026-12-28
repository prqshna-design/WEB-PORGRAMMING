
import 'dotenv/config';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { route } from './routes.js';

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer(async (req, res) => {
  try {
    const result = await route(req.method, req.url, {
      readData: async () => {
        const content = await readFile(
          new URL('./students.json', import.meta.url),
          'utf-8'
        );
        return JSON.parse(content);
      }
    });

    res.writeHead(result.status, {
      'Content-Type': result.type,
      'Access-Control-Allow-Origin': '*'
    });

    res.end(result.body);
  } catch (error) {
    console.error(error);

    res.writeHead(500, {
      'Content-Type': 'application/json'
    });

    res.end(JSON.stringify({
      error: 'Internal server error'
    }));
  }
});

server.listen(PORT, () => {
  console.log(`Node.js server running at http://localhost:${PORT}`);
});
