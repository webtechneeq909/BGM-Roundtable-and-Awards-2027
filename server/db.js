import mongoose from 'mongoose';
import { validateEnv } from './security.js';

export async function connectDB() {
  validateEnv();
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB_NAME || 'bgm_awards_2027';

  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, {
    dbName,
    serverSelectionTimeoutMS: 10000,
  });

  console.log(`Connected to MongoDB database: ${mongoose.connection.name}`);
  return mongoose.connection;
}
