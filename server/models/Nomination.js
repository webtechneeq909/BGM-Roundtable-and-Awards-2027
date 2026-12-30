import mongoose from 'mongoose';

const nominationSchema = new mongoose.Schema(
  {
    draftEntryId: { type: String, required: true, unique: true, trim: true },
    entryId: { type: String, default: null, sparse: true, trim: true },
    userEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    entry_track: {
      type: String,
      enum: ['main', 'grassroots'],
      default: 'main',
    },
    category: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: [
        'Draft saved',
        'Submitted',
        'Under Screening',
        'Shortlisted',
        'Jury Review',
        'Winner',
        'Rejected',
      ],
      default: 'Draft saved',
    },
    lastEditedStep: { type: Number, default: 2, min: 1, max: 6 },
    submittedAtIst: { type: String, default: '' },
    scores: {
      impact: { type: Number, default: 0, min: 0, max: 40 },
      originality: { type: Number, default: 0, min: 0, max: 25 },
      scale: { type: Number, default: 0, min: 0, max: 20 },
      evidence: { type: Number, default: 0, min: 0, max: 15 },
    },
    formData: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export const Nomination = mongoose.model('Nomination', nominationSchema);
