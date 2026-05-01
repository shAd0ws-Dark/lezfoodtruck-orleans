const server = Bun.serve({
  port: 3000,
  fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === '/' || url.pathname === '/lez.html') {
      const html = Bun.file('/home/z/my-project/public/lez.html');
      return new Response(html, {
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }
    return new Response('Not Found', { status: 404 });
  },
});
console.log('Server running on http://localhost:3000');
