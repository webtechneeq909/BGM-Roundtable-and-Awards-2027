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
    formData: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export const Nomination = mongoose.model('Nomination', nominationSchema);
