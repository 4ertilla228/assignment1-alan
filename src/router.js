const handlers = require('./handlers');
const { sendError } = require('./utils');

async function route(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const ctx = { url, id: null };
  let methods = null;

  if (path === '/') {
    methods = { GET: handlers.info };
  } else if (path === '/api/contacts') {
    methods = { GET: handlers.list, POST: handlers.create };
  } else {
    const match = path.match(/^\/api\/contacts\/([^/]+)$/);
    if (match) {
      ctx.id = match[1];
      methods = {
        GET: handlers.getOne,
        PUT: handlers.replace,
        PATCH: handlers.patch,
        DELETE: handlers.remove,
      };
    }
  }

  if (!methods) return sendError(res, 404, 'Route not found');

  const handler = methods[req.method];
  if (!handler) {
    return sendError(res, 405, 'Method not allowed', undefined, {
      Allow: Object.keys(methods).join(', '),
    });
  }

  await handler(req, res, ctx);
}

module.exports = { route };