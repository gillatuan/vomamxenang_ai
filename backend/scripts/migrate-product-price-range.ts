import { Prisma, PrismaClient } from '@prisma/client';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { sep } from 'node:path';

const key = '20261127120000_product_price_range';
const reviewedChain = [
  '20261005080000_add_quote_leads',
  '20261005090000_store_info_local_seo',
  '20261005100000_add_case_studies',
  '20261005110000_add_conversion_events',
  '20261005130000_lead_crm',
  '20261005140000_sales_quotes',
  '20261005150000_quote_to_order',
  '20261005160000_inventory_transaction_confirmation',
  '20261005170000_order_fulfillment',
  '20261005180000_order_payments',
  '20261005190000_receivables_aging',
  key,
];
const galleryKey = '20261202120000_content_image_galleries';
const mode = process.argv[2];
if (mode !== 'dry-run' && mode !== 'apply' && mode !== 'apply-reviewed-chain' && mode !== 'apply-content-gallery') {
  throw Error('Expected dry-run, apply, apply-reviewed-chain or apply-content-gallery');
}
if (process.env.APP_ENV !== 'production') throw Error('Production environment required');
const raw = process.env.DATABASE_URL;
if (!raw) throw Error('Direct production database URL missing');
const url = new URL(raw);
if (!['postgres:', 'postgresql:'].includes(url.protocol) || !url.hostname ||
    url.hostname.includes('accelerate.prisma-data.net')) throw Error('Direct PostgreSQL URL required');

function requireBackupProof() {
  const confirmation = mode === 'apply-content-gallery'
    ? 'APPLY-CONTENT-GALLERY-PRODUCTION'
    : mode === 'apply-reviewed-chain'
    ? 'APPLY-REVIEWED-PRICE-RANGE-CHAIN-PRODUCTION'
    : 'APPLY-PRODUCT-PRICE-RANGE-PRODUCTION';
  if (process.env.CONFIRM_PRODUCT_PRICE_MIGRATION !== confirmation) {
    throw Error('Explicit migration authorization required');
  }
  if (process.env.EXPECTED_PRODUCTION_DATABASE_NAME !== 'postgres' ||
      decodeURIComponent(url.pathname.slice(1)) !== 'postgres') throw Error('Unexpected database identity');
  const root = process.env.PRODUCTION_BACKUP_DIR;
  const marker = process.env.RESTORE_VERIFIED_MARKER;
  if (!root || !marker) throw Error('Fresh isolated restore verification missing');
  const directory = realpathSync(root), file = realpathSync(marker);
  if (!file.startsWith(directory + sep) || statSync(file).size > 16384) throw Error('Invalid restore marker');
  const proof = JSON.parse(readFileSync(file,'utf8'));
  if (proof.restoreVerified !== true || !/^[0-9a-f]{64}$/i.test(proof.sha256 ?? '')) {
    throw Error('Invalid backup and restore proof');
  }
  if (!['FULL_DATABASE','APPLICATION_DATA_ONLY_EXCLUDES_PRISMA_PROVIDER_EXTENSION'].includes(proof.restoreScope)) {
    throw Error('Invalid restore scope');
  }
  if (proof.restoreScope === 'APPLICATION_DATA_ONLY_EXCLUDES_PRISMA_PROVIDER_EXTENSION' &&
      (process.env.PRISMA_PROVIDER_APP_DATA_RESTORE !== 'YES' ||
       proof.fullOriginalArchivePreserved !== true ||
       !Number.isInteger(proof.excludedProviderEntries) || proof.excludedProviderEntries < 0)) {
    throw Error('Incomplete provider-aware restore proof');
  }
  const age = Date.now() - Date.parse(proof.verifiedAt);
  if (!Number.isFinite(age) || age < -60000 || age > 30 * 60000) throw Error('Restore proof is stale');
  if (!/^[0-9a-f]{40}$/i.test(process.env.AUDITED_SHA ?? '') ||
      proof.revision !== process.env.AUDITED_SHA) throw Error('Audited commit differs from restored commit');
}

async function main() {
  const prisma = new PrismaClient();
  try {
    const id = await prisma.$queryRaw<Array<{ name: string }>>`SELECT current_database()::text AS name`;
    if (id.length !== 1 || id[0].name !== 'postgres') throw Error('Unexpected live production DB');
    const local = readdirSync('prisma/migrations', { withFileTypes: true })
      .filter(x => x.isDirectory() && /^20\d{12}_/.test(x.name))
      .map(x => x.name);
    const target = mode === 'apply-content-gallery' ? galleryKey : key;
    if (!local.includes(target)) throw Error('Target migration missing from audited repository');
    const history = await prisma.$queryRaw<Array<{
      migration_name: string; checksum: string; finished_at: Date | null; rolled_back_at: Date | null;
    }>>`SELECT migration_name, checksum, finished_at, rolled_back_at FROM "_prisma_migrations"`;
    const completed = new Set(history.filter(x => x.finished_at && !x.rolled_back_at).map(x => x.migration_name));
    const unfinished = history.filter(x => !x.finished_at && !x.rolled_back_at);
    if (unfinished.length) throw Error('Failed or unfinished migration records exist; stop and review');

    // Production already has one historical migration that is intentionally absent
    // from current source. The old protected P2.1 workflow verifies its exact SHA-256.
    // Allow ONLY this known, completed and checksum-matched historical record.
    const legacyMigration = '20261004130000_product_category_relation';
    const legacyChecksum = '43e5e770f5d30fa626c7a0447f12e88588e50b0593512fb474bc91e5c335e36a';
    const unknown = [...completed].filter(name => !local.includes(name));
    const unapproved = unknown.filter(name => name !== legacyMigration);
    if (unapproved.length) throw Error('Unknown database migration(s): ' + unapproved.join(', '));
    if (unknown.includes(legacyMigration)) {
      const matching = history.filter(row =>
        row.migration_name === legacyMigration &&
        row.finished_at !== null &&
        row.rolled_back_at === null &&
        row.checksum === legacyChecksum
      );
      if (matching.length !== 1 || history.some(row =>
        row.migration_name === legacyMigration &&
        (row.finished_at === null || row.rolled_back_at !== null || row.checksum !== legacyChecksum)
      )) {
        throw Error('Historical category relation migration checksum/state mismatch; manual audit required');
      }
    }
    const pending = local.filter(name => !completed.has(name)).sort();
    console.log(JSON.stringify({mode,database:'postgres',target,pending,
      verifiedLegacyMigration:unknown.includes(legacyMigration) ? legacyMigration : null,
      alreadyApplied:completed.has(target)},null,2));
    if (mode === 'dry-run') return;
    requireBackupProof();
    const expected = mode === 'apply-reviewed-chain' ? reviewedChain : [target];
    if (pending.length !== expected.length || pending.some((name, index) => name !== expected[index])) {
      throw Error('Refusing to apply: pending migrations differ from the exact reviewed set for ' + mode);
    }
    // No $executeRawUnsafe DDL: only Prisma Migrate may record migration history.
    execFileSync('./node_modules/.bin/prisma', ['migrate','deploy'], {
      stdio:'inherit', env:{...process.env, DATABASE_URL:raw},
    });
    if (mode === 'apply-content-gallery') {
      const columns = await prisma.$queryRaw<Array<{ table_name: string }>>`
        SELECT table_name FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name IN ('Post', 'Product')
          AND column_name = 'galleryImageUrls' AND udt_name = '_text' AND is_nullable = 'NO'`;
      if (columns.length !== 2) throw Error('Post-deploy gallery columns not verified');
    } else {
      const actual = await prisma.$queryRaw<Array<{ count: bigint }>>`
        SELECT count(*)::bigint AS count FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = 'Product'
          AND column_name IN ('priceMin','priceMax')`;
      if (Number(actual[0]?.count) !== 2) throw Error('Post-deploy price columns not verified');
      const constraint = await prisma.$queryRaw<Array<{ count: bigint }>>`
        SELECT count(*)::bigint AS count FROM pg_constraint
        WHERE conname = 'Product_price_range_valid'
          AND conrelid = 'public."Product"'::regclass AND contype = 'c' AND convalidated`;
      if (Number(constraint[0]?.count) !== 1) throw Error('Post-deploy CHECK constraint not found');
    }
    const record = await prisma.$queryRaw<Array<{ migration_name: string }>>`
      SELECT migration_name FROM "_prisma_migrations"
      WHERE migration_name = ANY(ARRAY[${Prisma.join(expected)}]::text[])
        AND finished_at IS NOT NULL AND rolled_back_at IS NULL
      ORDER BY migration_name`;
    if (record.length !== expected.length || record.some((row, index) => row.migration_name !== expected[index])) {
      throw Error('Prisma migration history does not match the reviewed set after deploy');
    }
    console.log('[PRODUCTION MIGRATION] VERIFIED: schema and Prisma migration history for ' + mode);
  } finally {
    await prisma.$disconnect();
  }
}
main().catch(error=>{console.error('[PRODUCTION MIGRATION] FAILED: ' + (error instanceof Error ? error.message : 'Unknown error'));process.exitCode=1;});
