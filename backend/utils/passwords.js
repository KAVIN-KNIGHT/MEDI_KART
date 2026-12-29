import { timingSafeEqual } from 'node:crypto';
import bcrypt from 'bcryptjs';

export const verifyStoredPassword = async (password, storedPassword) => {
  if (typeof storedPassword !== 'string') return { valid: false, needsUpgrade: false };

  if (/^\$2[aby]\$\d{2}\$/.test(storedPassword)) {
    return { valid: await bcrypt.compare(password, storedPassword), needsUpgrade: false };
  }

  const supplied = Buffer.from(password);
  const legacy = Buffer.from(storedPassword);
  const valid = supplied.length === legacy.length && timingSafeEqual(supplied, legacy);
  return { valid, needsUpgrade: valid };
};
