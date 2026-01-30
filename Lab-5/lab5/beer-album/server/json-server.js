import jsonServer from 'json-server';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = jsonServer.create();
const router = jsonServer.router(join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

const PORT = 3000;

server.use(router);
server.listen(PORT, () => {
    console.log(`Сервер: http://localhost:${PORT}`);
});