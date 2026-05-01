import chalk from 'chalk';
import { createServer } from 'node:http';

const hostname = '127.0.0.1';

const port = 3000;

const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World desde el servidor Node.js\n');
});

server.listen(port, hostname, () => {
  console.log(chalk.green(`Server running at http://${hostname}:${port}/`));
});