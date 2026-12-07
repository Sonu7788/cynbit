import mongoose from 'mongoose';

const RoleSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    number: { type: String, required: true, trim: true },
    mark: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    focus: { type: String, required: true, trim: true },
    mode: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    skills: { type: [String], required: true, default: [] },
    work: { type: [String], required: true, default: [] },
    url: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Role = mongoose.models.Role || mongoose.model('Role', RoleSchema);
