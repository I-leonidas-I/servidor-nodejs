const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

  if (req.url === '/') {
    res.end('<h1>Página Inicial</h1><p>Bem-vindo ao meu servidor!</p>');
  } else if (req.url === '/sobre') {
    res.end('<h1>Sobre</h1><p>Este é um projeto da disciplina.</p>');
  } else if (req.url === '/contato') {
    res.end('<h1>Contato</h1><p>Email: seuemail@email.com</p>');
  } else {
    res.writeHead(404);
    res.end('<h1>404 - Página não encontrada</h1>');
  }
});

server.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});