const crypto = require('node:crypto');
const { readAll, writeAll } = require('./storage');
const { sendJson, sendError, parseBody } = require('./utils');
const { validate, pick } = require('./validate');

async function find(id) {
  const contacts = await readAll();
  return { contacts, index: contacts.findIndex((c) => c.id === id) };
}

function info(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: 'Baiguzhinov Alan',
      group: 'SE-2531',
      variant: 8,
      resource: 'contacts',
      endpoints: [
        'GET /',
        'GET /api/contacts (filter: ?group=family|friends|work)',
        'GET /api/contacts/:id',
        'POST /api/contacts',
        'PUT /api/contacts/:id',
        'PATCH /api/contacts/:id',
        'DELETE /api/contacts/:id',
      ],
    },
  });
}

async function list(req, res, { url }) {
  let contacts = await readAll();
  const group = url.searchParams.get('group');
  if (group !== null) {
    contacts = contacts.filter((c) => c.group && c.group.toLowerCase() === group.toLowerCase());
  }
  sendJson(res, 200, { count: contacts.length, data: contacts });
}

async function getOne(req, res, { id }) {
  const { contacts, index } = await find(id);
  if (index === -1) return sendError(res, 404, 'Contact not found');
  sendJson(res, 200, { data: contacts[index] });
}

async function create(req, res) {
  const body = await parseBody(req);
  const errors = validate(body);
  if (errors.length) return sendError(res, 400, 'Validation failed', errors);

  const now = new Date().toISOString();
  const contact = { id: crypto.randomUUID(), ...pick(body), createdAt: now, updatedAt: now };

  const contacts = await readAll();
  contacts.push(contact);
  await writeAll(contacts);

  sendJson(res, 201, { data: contact }, { Location: `/api/contacts/${contact.id}` });
}

async function replace(req, res, { id }) {
  const { contacts, index } = await find(id);
  if (index === -1) return sendError(res, 404, 'Contact not found');

  const body = await parseBody(req);
  const errors = validate(body);
  if (errors.length) return sendError(res, 400, 'Validation failed', errors);

  const old = contacts[index];
  contacts[index] = { id: old.id, ...pick(body), createdAt: old.createdAt, updatedAt: new Date().toISOString() };
  await writeAll(contacts);
  sendJson(res, 200, { data: contacts[index] });
}

async function patch(req, res, { id }) {
  const { contacts, index } = await find(id);
  if (index === -1) return sendError(res, 404, 'Contact not found');

  const body = await parseBody(req);
  const errors = validate(body, true);
  if (errors.length) return sendError(res, 400, 'Validation failed', errors);

  contacts[index] = { ...contacts[index], ...pick(body), updatedAt: new Date().toISOString() };
  await writeAll(contacts);
  sendJson(res, 200, { data: contacts[index] });
}

async function remove(req, res, { id }) {
  const { contacts, index } = await find(id);
  if (index === -1) return sendError(res, 404, 'Contact not found');

  contacts.splice(index, 1);
  await writeAll(contacts);
  sendJson(res, 204);
}

module.exports = { info, list, getOne, create, replace, patch, remove };