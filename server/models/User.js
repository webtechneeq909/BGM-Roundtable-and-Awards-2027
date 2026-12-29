import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    acc_full_name: { type: String, required: true, trim: true },
    acc_email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    acc_mobile: { type: String, required: true, trim: true },
    acc_organisation: { type: String, default: '', trim: true },
    passwordHash: { type: String, required: true },
    verified: { type: Boolean, default: false },
    role: {
      type: String,
      enum: ['applicant', 'reviewer', 'jury', 'super_admin'],
      default: 'applicant',
    },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
