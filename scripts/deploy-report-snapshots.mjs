import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const initial = '20261029025328_init';
const addition = '20261217190000_report_snapshots';
const root = fileURLToPath(new URL('../', import.meta.url));
const migrations = fileURLToPath(new URL('../prisma/migrations/', import.meta.url));
const releaseEnv = process.env.VERCEL_ENV;
const onVercel = process.env.VERCEL === '1';

async function release() {
  if (!onVercel && !releaseEnv) return;
  if (releaseEnv === 'preview' || releaseEnv === 'development') {
    console.log('Report snapshots: skipping migrations outside production.');
    return;
  }
  if (!onVercel || releaseEnv !== 'production' || process.env.VERCEL_GIT_REPO_OWNER?.toLowerCase() !== 'gunjannnn30' || process.env.VERCEL_GIT_REPO_SLUG !== 'orbitory' || process.env.VERCEL_GIT_COMMIT_REF !== 'master') {
    throw new Error('Production migration target is not verified.');
  }
  let url;
  try { url = new URL(process.env.DATABASE_URL ?? ''); } catch { throw new Error('The existing direct database connection is unavailable.'); }
  if (!['postgres:', 'postgresql:'].includes(url.protocol) || url.hostname !== 'db.prisma.io' || url.searchParams.get('sslmode') !== 'require') {
    throw new Error('The production database is not using the expected direct Prisma Postgres connection.');
  }
  const found = readdirSync(migrations, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
  if (found.length !== 2 || found[0] !== initial || found[1] !== addition) throw new Error('Unreviewed migration files are present; stop before changing production.');
  const db = new pg.Client({ connectionString: url.toString(), connectionTimeoutMillis: 5_000, statement_timeout: 4_000 });
  let state;
  try {
    await db.connect();
    const result = await db.query(`
      SELECT migration_name, finished_at IS NOT NULL AS finished
      FROM "_prisma_migrations"
      WHERE rolled_back_at IS NULL
      ORDER BY started_at
    `);
    state = result.rows;
  } catch { throw new Error('Could not verify the existing migration history. No schema changes were attempted.'); }
  finally { await db.end().catch(() => {}); }
  if (!state.some(row => row.migration_name === initial && row.finished) || state.some(row => !row.finished || ![initial, addition].includes(row.migration_name))) {
    throw new Error('The initial migration is missing or the database has an unresolved migration. No schema changes were attempted.');
  }
  if (state.some(row => row.migration_name === addition && row.finished)) {
    console.log('Report snapshots: production table is already recorded as migrated.');
    return;
  }
  const command = spawnSync(process.execPath, [fileURLToPath(new URL('../node_modules/prisma/build/index.js', import.meta.url)), 'migrate', 'deploy'], {
    cwd: root, env: process.env, timeout: 60_000, encoding: 'utf8', maxBuffer: 512 * 1024,
  });
  if (command.status !== 0) {
    const codes = [...new Set(`${command.stdout ?? ''} ${command.stderr ?? ''}`.match(/\bP\d{4}\b/g) ?? [])].join(', ');
    throw new Error(`Report snapshot migration did not finish${codes ? ` (${codes})` : ''}. The release has stopped.`);
  }
  console.log('Report snapshots: applied the additive production table migration.');
}

release().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
