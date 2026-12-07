import { roles as defaultRoles } from '../app/roles.mjs';
import { Role } from './models/Role.js';

let seedPromise = null;

/**
 * Seed the roles collection if it is currently empty.
 * Safe against concurrent requests (e.g. React Strict Mode double-fetch).
 */
export async function ensureRolesSeeded() {
  const count = await Role.countDocuments();
  if (count > 0) {
    return count;
  }

  if (!seedPromise) {
    seedPromise = (async () => {
      const ops = defaultRoles.map((role) => ({
        updateOne: {
          filter: { id: role.id },
          update: { $setOnInsert: role },
          upsert: true,
        },
      }));
      await Role.bulkWrite(ops, { ordered: false });
      return Role.countDocuments();
    })().finally(() => {
      seedPromise = null;
    });
  }

  return seedPromise;
}

/**
 * Upsert all default roles into MongoDB (used for explicit initialization).
 */
export async function upsertDefaultRoles() {
  const ops = defaultRoles.map((role) => ({
    updateOne: {
      filter: { id: role.id },
      update: { $set: role },
      upsert: true,
    },
  }));
  await Role.bulkWrite(ops);
  return Role.find({}, { _id: 0 }).sort({ number: 1 }).lean();
}
