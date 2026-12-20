const GROUPS = ['family', 'friends', 'work'];

function validate(body, partial = false) {
  const errors = [];
  const { name, email, phone, group } = body;

  if (name === undefined) {
    if (!partial) errors.push('name is required');
  } else if (typeof name !== 'string' || name.trim() === '') {
    errors.push('name must be a non-empty string');
  }

  if (email === undefined) {
    if (!partial) errors.push('email is required');
  } else if (typeof email !== 'string' || !email.includes('@')) {
    errors.push('email must be a string containing "@"');
  }

  if (phone !== undefined && typeof phone !== 'string') {
    errors.push('phone must be a string');
  }

  if (group !== undefined && !GROUPS.includes(group)) {
    errors.push(`group must be one of: ${GROUPS.join(', ')}`);
  }

  return errors;
}

function pick(body) {
  const result = {};
  for (const field of ['name', 'email', 'phone', 'group']) {
    if (body[field] !== undefined) result[field] = body[field];
  }
  return result;
}

module.exports = { validate, pick };