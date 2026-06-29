// Splits the JSONPlaceholder "name" field into first/last name.
// Assumption: everything before the first space is the first name,
// everything after is the last name (documented in README).
export function splitName(fullName = '') {
  const parts = fullName.trim().split(' ');
  return {
    firstName: parts[0] || '',
    lastName: parts.slice(1).join(' ') || '',
  };
}

// Maps a raw JSONPlaceholder user record into the shape the dashboard
// works with internally. Department has no API equivalent, so we cycle
// through a fixed list deterministically by id (documented in README).
export function mapApiUser(user, departments) {
  const { firstName, lastName } = splitName(user.name);
  const department = departments[(user.id - 1) % departments.length];
  return {
    id: user.id,
    firstName,
    lastName,
    email: user.email,
    department,
  };
}

// Builds the payload the mock API expects when creating/updating a user.
export function toApiPayload(formUser) {
  return {
    name: `${formUser.firstName} ${formUser.lastName}`.trim(),
    email: formUser.email,
    department: formUser.department,
  };
}

export function generateTempId(users) {
  const maxId = users.reduce((max, u) => Math.max(max, u.id), 0);
  return maxId + 1;
}
