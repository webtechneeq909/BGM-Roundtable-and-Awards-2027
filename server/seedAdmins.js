import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { connectDB } from './db.js';
import { User } from './models/User.js';

dotenv.config();

const accounts = [
  {
    acc_full_name: 'BGM Main Admin',
    acc_email: process.env.SEED_ADMIN_EMAIL || 'admin@bgmfoundation.org',
    acc_mobile: '02247508002',
    acc_organisation: 'BGM Foundation',
    password: process.env.SEED_ADMIN_PASSWORD || 'BgmAdmin@2027',
    role: 'super_admin',
  },
  {
    acc_full_name: 'BGM Jury Member 1',
    acc_email: process.env.SEED_JURY_EMAIL || 'jury1@bgmfoundation.org',
    acc_mobile: '02247508003',
    acc_organisation: 'BGM Jury Panel',
    password: process.env.SEED_JURY_PASSWORD || 'BgmJury@2027',
    role: 'jury',
  },
];

async function run() {
  const conn = await connectDB();
  for (const acc of accounts) {
    const email = acc.acc_email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(acc.password, 12);
    await User.findOneAndUpdate(
      { acc_email: email },
      {
        $set: {
          acc_full_name: acc.acc_full_name,
          acc_mobile: acc.acc_mobile,
          acc_organisation: acc.acc_organisation,
          passwordHash,
          verified: true,
          role: acc.role,
        },
      },
      { upsert: true, returnDocument: 'after' }
    );
    console.log(`Seeded ${acc.role}: ${email}`);
  }
  await conn.close();
}

run().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
