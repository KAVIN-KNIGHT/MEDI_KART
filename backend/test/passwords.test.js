import test from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';
import { verifyStoredPassword } from '../utils/passwords.js';

test('legacy passwords work once and are marked for upgrade', async () => {
  assert.deepEqual(await verifyStoredPassword('correct secret', 'correct secret'), { valid: true, needsUpgrade: true });
  assert.deepEqual(await verifyStoredPassword('wrong secret', 'correct secret'), { valid: false, needsUpgrade: false });
});

test('bcrypt passwords remain valid without another upgrade', async () => {
  const hash = await bcrypt.hash('correct secret', 4);
  assert.deepEqual(await verifyStoredPassword('correct secret', hash), { valid: true, needsUpgrade: false });
  assert.deepEqual(await verifyStoredPassword('wrong secret', hash), { valid: false, needsUpgrade: false });
});
