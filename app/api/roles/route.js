import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/mongodb.js';
import { Role } from '../../../lib/models/Role.js';
import { ensureRolesSeeded, upsertDefaultRoles } from '../../../lib/seedRoles.js';

export const dynamic = 'force-dynamic';

/**
 * GET /api/roles
 * Lists internship roles from MongoDB (auto-seeding defaults if empty).
 * Optional query params: ?q=searchTerm&mode=workMode
 */
export async function GET(request) {
  try {
    await connectDB();
    await ensureRolesSeeded();

    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q')?.trim();
    const mode = searchParams.get('mode')?.trim();

    const filter = {};
    if (mode) {
      filter.mode = { $regex: mode, $options: 'i' };
    }
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { focus: { $regex: q, $options: 'i' } },
        { summary: { $regex: q, $options: 'i' } },
        { skills: { $elemMatch: { $regex: q, $options: 'i' } } },
      ];
    }

    const roles = await Role.find(filter, { _id: 0 }).sort({ number: 1 }).lean();
    return NextResponse.json({ roles, count: roles.length });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to load internship roles from database.', details: error.message },
      { status: 500 }
    );
  }
}

/**
 * POST /api/roles
 * Initializes default roles when { action: 'seed' } is sent, or creates a new role.
 */
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json().catch(() => ({}));

    if (body?.action === 'seed') {
      const roles = await upsertDefaultRoles();
      return NextResponse.json({ roles, count: roles.length, seeded: true });
    }

    const required = ['id', 'number', 'mark', 'title', 'focus', 'mode', 'summary', 'url'];
    const missing = required.filter((field) => !body?.[field]);
    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Missing required fields: ${missing.join(', ')}` },
        { status: 400 }
      );
    }

    const created = await Role.create({
      id: body.id,
      number: body.number,
      mark: body.mark,
      title: body.title,
      focus: body.focus,
      mode: body.mode,
      summary: body.summary,
      skills: Array.isArray(body.skills) ? body.skills : [],
      work: Array.isArray(body.work) ? body.work : [],
      url: body.url,
    });

    const role = created.toObject();
    delete role._id;
    return NextResponse.json({ role }, { status: 201 });
  } catch (error) {
    const status = error?.code === 11000 ? 409 : 500;
    return NextResponse.json(
      { error: error?.code === 11000 ? 'Role with this id already exists.' : 'Failed to save role.', details: error.message },
      { status }
    );
  }
}
