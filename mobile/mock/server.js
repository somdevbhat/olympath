// Development only. Fake accounts; never deploy this.
const http = require('node:http');

const user = { id: 'u1', name: 'Riya', grade: 6 };
const sessions = new Set();
const topics = [
  ['number-theory', 'Number Theory', 'Factors, multiples, remainders', true],
  ['algebra', 'Algebra', 'Patterns and unknowns', true],
  ['combinatorics', 'Combinatorics', 'Smart ways to count', true],
  ['geometry', 'Geometry', 'Shapes and angles', false],
  ['logic', 'Logic', 'Reasoning puzzles', false],
].map(([id, name, description, available]) => ({ id, name, description, available }));

http
  .createServer((req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(body ? JSON.stringify(body) : undefined);
    };
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      if (req.method === 'POST' && req.url === '/auth/login') {
        let body = {};
        try {
          body = JSON.parse(raw);
        } catch {}
        if (body.username !== 'riya' || body.password !== 'practice') return send(401);
        const issued = `mock-${Date.now()}`;
        sessions.add(issued);
        return send(200, { token: issued, user });
      }
      if (!sessions.has(token)) return send(401);
      if (req.url === '/auth/me') return send(200, user);
      if (req.url === '/auth/logout') {
        sessions.delete(token);
        return send(204);
      }
      if (req.url === '/topics') return send(200, topics);
      send(404);
    });
  })
  .listen(8000, () => console.log('Mock API on port 8000. Sign in as riya / practice'));
