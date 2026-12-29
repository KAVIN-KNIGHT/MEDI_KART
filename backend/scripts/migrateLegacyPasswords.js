import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

if (!process.env.MONGO_URI) throw new Error('MONGO_URI required');

const apply = process.argv.includes('--apply');
let legacyCount = 0;
let migratedCount = 0;

try {
  await mongoose.connect(process.env.MONGO_URI);

  for await (const user of User.collection.find({}, { projection: { password: 1 } })) {
    if (typeof user.password !== 'string' || /^\$2[aby]\$\d{2}\$/.test(user.password)) continue;
    legacyCount += 1;

    if (apply) {
      const passwordHash = await bcrypt.hash(user.password, 12);
      const result = await User.collection.updateOne(
        { _id: user._id, password: user.password },
        { $set: { password: passwordHash } }
      );
      migratedCount += result.modifiedCount;
    }
  }

  console.log(apply
    ? `Migrated ${migratedCount} of ${legacyCount} legacy passwords.`
    : `Found ${legacyCount} legacy passwords. Run with --apply to migrate them.`);
} catch (error) {
  console.error('Password migration failed:', error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
