# MediKart

MediKart is a React and Express storefront backed by MongoDB. It supports product browsing, a cart, cash on delivery orders, customer order history, and an admin dashboard. Use Node.js 20.19 or newer.

## Setup

Install dependencies in `backend/` and `Frontend/` with `npm install` in each directory. MongoDB must support transactions (a replica set or MongoDB Atlas) for checkout.

Create `backend/.env`:

```env
MONGO_URI=mongodb://localhost:27017/medikart?replicaSet=rs0
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
PORT=5000
```

Create `Frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Run `npm run dev` in both `backend/` and `Frontend/`. From the repository root, `npm run dev:backend` and `npm run dev:frontend` are equivalent.

Checkout currently uses **cash on delivery**. The application does not accept or retain payment card details.

## Admin setup

To create a separate admin account, run this from `backend/` in a trusted server environment while MongoDB is available:

```bash
node scripts/createAdmin.js --email=new-admin@example.com --name="Admin Name" --phone=1234567890
```

The command prints a randomly generated password once. Save it securely, then sign in with that email and password. To grant admin access to an existing account instead, run:

```bash
node scripts/updateAdminRole.js --email=admin@example.com
```

There is no automatic admin promotion at startup.

## Existing databases

Before deploying these changes against an existing database, back it up and run the one-time migration from `backend/`:

```bash
node scripts/migrateLegacyData.js
```

It hashes legacy plaintext passwords, removes previously stored card fields, converts numeric order totals, and links old orders to users when their email uniquely matches. Orders without a unique matching account cannot be linked automatically. The migration cannot remove sensitive data from backups; handle those through your backup retention process.

An existing account with a plaintext password is also upgraded to bcrypt automatically after its first successful login. The full migration is still needed to clean legacy order data.

## Optional contact form

To enable email delivery from the contact form, also set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_TO` in `backend/.env`. Without these settings, the form reports that delivery is unavailable.

## Validation

Run `npm test` from the repository root to execute the backend access test, frontend ESLint, and the production build. To seed demo products, run `node scripts/seedProducts.js` from `backend/`.

The Vite build uses a root base path and `Frontend/vercel.json` rewrites client routes to the app entry point. For another host, configure an equivalent SPA fallback and set `VITE_API_URL` to the deployed API URL. Add the deployed frontend origin to `CLIENT_URL` (comma separated origins are supported).
