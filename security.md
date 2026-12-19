# Security model

This document describes what Orbitory protects, where the trust boundaries are, and what it does not attempt. It is written for an operator or a reviewer reading the code, and every claim here has a file behind it.

## Scope

**Protected**

- Account credentials and sessions
- Private collections: bookmarks, saved comparisons, saved report snapshots
- Research write access, which is restricted to operator-approved accounts
- The integrity of the research record: every claim carries an evidence status and its sources

**Not provided**

- No multi-factor authentication and no email verification. An account is an email, a username and a password.
- No encryption at rest inside the application. Postgres stores plaintext research data and session hashes; encryption at rest is the database's job.
- No protection from a compromised host. Root on the app process reads `DATABASE_URL` and every session hash.
- No anonymous access to data pages. The universe, dossiers, metrics and reports are public; anything personal requires a session.

## Assets and trust boundaries

```
Untrusted                        Trusted
─────────                        ───────
Browser input ──HTTPS──▶ Reverse proxy ──HTTP──▶ Next.js process ──▶ PostgreSQL
cookies, query strings,  (TLS, forwarded        (holds DATABASE_URL,
form bodies, paths        headers)               session hashing)
```

- **Browser.** Untrusted. Every input is validated with Zod at the route boundary, and every authorisation decision is made on the server. Client-side checks are convenience only.
- **Reverse proxy.** Trusted for TLS termination and forwarded headers. Strip client-supplied `X-Forwarded-*` headers it does not control; `trustedOrigins()` in `src/server/http.ts` reads `x-forwarded-host` and `x-forwarded-proto`, so a proxy that passes attacker-controlled values widens the accepted origin set.
- **App process.** Trusted. Holds the database URL and the ability to mint sessions.
- **PostgreSQL.** Trusted storage. Use network isolation, least-privilege credentials and backups classified like production data.

There is no outbound AI call, no object storage and no third-party data processor in the request path.

## Authentication

Registration and login live in `src/app/api/auth/`. Passwords are hashed with bcrypt at cost 12 (`bcrypt.hash(password, 12)`); the plaintext is never stored or logged. Registration is rate limited to 20 attempts per 30 minutes per IP, and rejects a duplicate email or username with a `409` that names which one collided.

Sessions are database rows, not JWTs:

- The cookie holds a 32-byte random token (`crypto.randomBytes(32).toString("base64url")`).
- The `Session` row stores only `sha256(token)`, so a database dump contains no usable token.
- The cookie is `HttpOnly`, `SameSite=Lax`, `path=/`, and `Secure` when `NODE_ENV=production`.
- `SESSION_TTL_DAYS` (default 30) sets expiry. An expired session is deleted on first use rather than by a sweeper.
- `validateSessionToken` rejects a token longer than 200 characters before it reaches the database, and returns a narrow `SessionUser` (id, email, username, name, avatar, settings) so a handler cannot accidentally serialise a password hash.
- `revokeAllSessions(userId)` exists for "sign out everywhere"; logout deletes the one session row.

## Authorisation

Two kinds, and they are checked in different places.

**Account scope.** Anything personal is filtered by the session user's id in the query itself, not after loading: bookmarks are a per-user private collection (`collectionId = orbitory-bookmarks:${userId}`) and every read joins through `collection.userId`. Report snapshots are read with `where: { ownerId, report: { userId: ownerId } }`. A signed-in user cannot read another account's rows because the query never looks outside their id.

**Research write access.** `isResearchEditor(id)` compares the user's database id against `RESEARCH_EDITOR_IDS`. If the variable is unset, nobody can write research records: the default is closed, and registration never grants it. The check is on the id rather than the email because an email can be self-registered.

The distinction matters: account scope is a data filter, research access is a capability. They are not interchangeable, and neither is inferred from the other.

## CSRF and origin checks

`assertTrustedOrigin()` runs on state-changing methods. It skips `GET`, `HEAD` and `OPTIONS`, skips requests with no `Origin` header (non-browser clients still need a valid session cookie), and otherwise requires the origin to be one of: `APP_URL`, the request's own origin, or the forwarded host with its protocol. A mismatch throws `403 CSRF_REJECTED`.

This is a second layer under `SameSite=Lax`, not a replacement for a CSRF token. It is enough for a same-origin application with no cross-site form posts, and it is the reason there is no token in the markup.

## Input validation

- Every request body and query string is parsed by a Zod schema in `src/lib/schemas.ts`. Failures become `422 VALIDATION_ERROR` with the field paths and messages, so the client can render them per field.
- Enum filters are checked against the Prisma enum object before use (`Object.hasOwn(CompanyStatus, status)`), so a crafted value cannot reach the database as an invalid enum.
- Slugs are validated by pattern (`/^[a-z0-9]+(?:-[a-z0-9]+)*$/`) before they are used in a query or a filename.
- The report download path validates the shape of the path segments and rejects anything that is not a known report type, so a filename cannot be used to reach another route or a filesystem path.

## Rate limiting

`src/server/rate-limit.ts` is a fixed-window counter per key, held in a `Map` on `globalThis` so it survives hot reload within one process. Keys are caller-supplied, usually `action:ip` or `action:user`. A sweep every 60 seconds drops expired buckets.

**Limitation, stated plainly:** this is correct for a single Node process and wrong for a fleet. Two instances have two counters, so the effective limit doubles. A multi-instance deployment needs a shared store (Redis or the platform's own limiter). The code comment says so.

## Data handling

- **Reports.** Live reports contain only public research data and are served with `Cache-Control: public, max-age=300`. Snapshots contain server-generated bytes only, are capped at 512 KiB and 50 per account, and are served with `Cache-Control: private, no-store` after an owner check. The save path runs inside a serializable transaction and maps a `P2034` conflict to a clean `409` instead of a retry loop.
- **PDF content.** Report text is generated from database rows; `pdfText()` rewrites characters the built-in Helvetica cannot encode. No user-supplied HTML is rendered into a PDF.
- **Audit trail.** Claim edits through `/api/admin/research` write a `ResearchEdit` row (user, company, field, summary, timestamp). That is the only audit trail; other research mutations are not recorded beyond their own rows.
- **Logging.** `jsonError` logs unexpected failures server-side with an `[orbitory:api]` prefix and returns a generic `500 INTERNAL_ERROR` to the client. Error responses never include a stack trace, a SQL fragment or a connection string.

## Secrets and configuration

- `src/lib/env.ts` validates the environment with Zod at import: `DATABASE_URL` is required, `APP_URL` falls back to the host's external URL and then to `http://localhost:3000`, `SESSION_TTL_DAYS` is bounded to 1–365. An invalid environment fails at boot rather than at the first request.
- `.env` is git-ignored and `.env.example` holds placeholders only. Never commit a real connection string, and never print one in build logs.
- `RESEARCH_EDITOR_IDS` is an operator-held allowlist of database ids. It is not exposed to the client, and the UI simply shows no editing controls when it is absent.
- Seeded demo credentials (`pm@orbitory.demo`) exist for local development. Do not seed a public deployment with them.

## Known gaps

- **No MFA, no email verification, no password reset flow.** An account is as strong as its password.
- **Rate limiting is per process**, as described above.
- **No CSRF token**, only the origin check plus `SameSite=Lax`.
- **No audit trail for most research changes.** `ResearchEdit` covers claim edits only.
- **No row-level security in Postgres.** Isolation depends on the query filters in the server modules being right; the database will not enforce it if a query is written wrong.
- **Public research data is genuinely public.** Anything added to a dossier is readable without a session by design.

## Operational checklist

1. `DATABASE_URL` points at the intended database, with least-privilege credentials and backups enabled.
2. `APP_URL` is the exact public origin, including scheme, so cookies and origin checks line up.
3. `NODE_ENV=production` so session cookies are `Secure`.
4. `RESEARCH_EDITOR_IDS` is set only if someone is meant to edit research, and lists database ids.
5. Migrations are applied with `npm run db:migrate`; never run `db:setup`, `db:seed` or a schema push against production.
6. `GET /api/health` returns `{"status":"ok","database":"ok"}`.
7. Reverse proxy strips client-supplied forwarding headers and enforces HTTPS.
