export const COMPARISON_FIELDS = [
  ['Main focus', 'focus'],
  ['Work mode', 'mode'],
  ['Skills mentioned', 'skills'],
  ['Responsibilities', 'work'],
];

/**
 * Parse and validate a list of role IDs for a 2-role comparison.
 * Accepts either a comma-separated string or an array of strings.
 */
export function parseCompareIds(input) {
  const raw = Array.isArray(input)
    ? input.flatMap((v) => String(v).split(','))
    : typeof input === 'string'
      ? input.split(',')
      : [];

  const ids = [];
  for (const item of raw) {
    const trimmed = item.trim();
    if (trimmed && !ids.includes(trimmed)) {
      ids.push(trimmed);
    }
  }
  return ids;
}

/**
 * Order fetched role documents to match the requested ID sequence.
 */
export function orderRolesByIds(roles, ids) {
  const byId = new Map(roles.map((role) => [role.id, role]));
  return ids.map((id) => byId.get(id)).filter(Boolean);
}
