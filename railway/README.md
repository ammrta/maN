# Railway deployment

This adapter runs the existing application on Node.js 24 without a Cloudflare runtime or ChatGPT identity. Deploy the repository root using its Dockerfile. No npm dependencies are required at runtime.

## Required Railway configuration

- One service, one replica.
- Persistent volume mounted at `/data`. SQLite, sessions and uploaded objects are all stored there.
- `DATA_DIR=/data` (Railway's `RAILWAY_VOLUME_MOUNT_PATH` is also supported).
- Generate a public domain; Railway supplies `RAILWAY_PUBLIC_DOMAIN`. Alternatively set `PUBLIC_URL=https://your-domain`.
- `ADMIN_SETUP_TOKEN`: a random secret of at least 32 bytes, provided through Railway's secret variables, never Git.
- Health check: `/health`.

The process refuses production startup without a public HTTPS origin and a configured persistent data directory. Migrations run transactionally before accepting requests. Configure volume backups in Railway before collecting production orders. Do not mount the volume in more than one active replica.

## Accounts

Customers register with a username and password (minimum 12 characters). Passwords use scrypt with individual salts. Opaque sessions are stored hashed in SQLite and sent in HttpOnly/Secure/SameSite cookies. Recovery codes are displayed once and rotate after use. Password recovery revokes all old sessions. There is no email delivery dependency.

Owner setup: open `/account#setup=ADMIN_SETUP_TOKEN_VALUE` yourself, create the owner account, save the recovery code. The fragment is removed from browser history immediately and the setup token is not sent as part of the HTTP URL. Setup only succeeds once. Then remove `ADMIN_SETUP_TOKEN` from Railway variables. Owner controls are at `/admin`, never in the customer navigation. Creating an ordinary customer account cannot grant owner access.

The adapter strips all incoming `oai-*` identity headers; only authenticated server-side sessions can supply identity to the existing application. Never expose the Worker handler directly as a separate public service.

## Validation

`node --test railway/server.test.mjs worker/api.test.js worker/i18n.test.js`

Tests cover account registration, authentication, one-time owner setup, recovery, cookie flags, identity spoofing, origin checks, volume persistence, bookings, price quotes, payment records and document access. Local HTTP tests bind a loopback port.

## Migration status

On 2026-12-11, the existing published site's orders, documents, deliveries and settings tables were empty. Recheck all application tables immediately before switching customers to Railway. Do not overwrite or drop the existing Site until the Railway deployment and owner account have been verified. Local `.local-data` and any secrets must never be committed.
