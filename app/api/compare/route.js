import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/mongodb.js';
import { Role } from '../../../lib/models/Role.js';
import { ensureRolesSeeded } from '../../../lib/seedRoles.js';
import { COMPARISON_FIELDS, orderRolesByIds, parseCompareIds } from '../../../lib/compareRoles.js';

export const dynamic = 'force-dynamic';

async function buildComparison(ids) {
  if (ids.length !== 2) {
    return NextResponse.json(
      { error: 'Please provide exactly two distinct role IDs to compare.' },
      { status: 400 }
    );
  }

  await connectDB();
  await ensureRolesSeeded();

  const docs = await Role.find({ id: { $in: ids } }, { _id: 0 }).lean();
  const ordered = orderRolesByIds(docs, ids);

  if (ordered.length !== 2) {
    const foundIds = new Set(ordered.map((r) => r.id));
    const missing = ids.filter((id) => !foundIds.has(id));
    return NextResponse.json(
      { error: `Role(s) not found: ${missing.join(', ')}` },
      { status: 404 }
    );
  }

  return NextResponse.json({
    roles: ordered,
    fields: COMPARISON_FIELDS,
  });
}

/**
 * GET /api/compare?ids=full-stack,backend
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const paramValues = searchParams.getAll('ids');
    const singleValues = searchParams.getAll('id');
    const ids = parseCompareIds([...paramValues, ...singleValues]);
    return await buildComparison(ids);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to compare roles.', details: error.message },
      { status: 500 }
    );
  }
}

/**
 * POST /api/compare
 * Body: { ids: ['full-stack', 'backend'] }
 */
export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const ids = parseCompareIds(body?.ids);
    return await buildComparison(ids);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to compare roles.', details: error.message },
      { status: 500 }
    );
  }
}
