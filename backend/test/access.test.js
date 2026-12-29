import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import orderRoutes from '../routes/order.js';
import adminRoutes from '../routes/adminRoutes.js';
import userRoutes from '../routes/users.js';
import { requireAdmin } from '../middleware/auth.js';

test('non-admin users are denied by the role guard', () => {
  let status;
  let nextCalled = false;
  requireAdmin({ user: { role: 'user' } }, { status(code) { status = code; return this; }, json() {} }, () => { nextCalled = true; });
  assert.equal(status, 403);
  assert.equal(nextCalled, false);
});

test('anonymous callers cannot access checkout, orders, or admin APIs', async () => {
  const app = express();
  app.use(express.json(), orderRoutes, adminRoutes, userRoutes);
  const server = app.listen(0);
  try {
    const origin = `http://127.0.0.1:${server.address().port}`;
    for (const [method, path] of [['POST', '/checkout'], ['GET', '/orders/user/507f1f77bcf86cd799439011'], ['PATCH', '/orders/507f1f77bcf86cd799439011/cancel'], ['GET', '/admin/users'], ['POST', '/admin/products'], ['GET', '/me']]) {
      const response = await fetch(origin + path, { method });
      assert.equal(response.status, 401, `${method} ${path}`);
    }
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
