# Assignment 1 - Contacts API (Node.js, no frameworks)

- **Full name:** Baiguzhinov Alan
- **Group:** SE-2531
- **Last digit of student ID:** 8
- **Variant:** 8 - Contacts (`/api/contacts`)

## Install and run

```bash
npm install
npm start      # run the server
npm run dev    # run with auto-restart
```

The server listens on `process.env.PORT` or `3000`.

## Endpoints

| Method | Path | Description | curl example |
|--------|------|-------------|--------------|
| GET | / | API info | `curl http://localhost:3000/` |
| GET | /api/contacts | List, optional `?group=` | `curl "http://localhost:3000/api/contacts?group=work"` |
| GET | /api/contacts/:id | Get one | `curl http://localhost:3000/api/contacts/<id>` |
| POST | /api/contacts | Create | `curl -X POST http://localhost:3000/api/contacts -H "Content-Type: application/json" -d '{"name":"Ann","email":"ann@mail.kz"}'` |
| PUT | /api/contacts/:id | Replace | `curl -X PUT http://localhost:3000/api/contacts/<id> -H "Content-Type: application/json" -d '{"name":"Ann","email":"ann@mail.kz","group":"work"}'` |
| PATCH | /api/contacts/:id | Partial update | `curl -X PATCH http://localhost:3000/api/contacts/<id> -H "Content-Type: application/json" -d '{"phone":"+77010000000"}'` |
| DELETE | /api/contacts/:id | Delete | `curl -X DELETE http://localhost:3000/api/contacts/<id>` |

## Project structure

- `src/server.js` - server, logger, top-level error handling
- `src/router.js` - matches method and path to a handler
- `src/handlers.js` - one function per endpoint
- `src/storage.js` - reads and writes `data/contacts.json`
- `src/validate.js` - validation rules
- `src/utils.js` - sendJson, sendError, parseBody

## AI usage statement

I used Claude (Anthropic) for a step-by-step walkthrough and code examples. I read, ran and tested all of the code myself and can explain how it works.