/**
 * Create or upgrade the PostgreSQL schema (`npm run db:sync`).
 * Katal runs it before each release starts, with the database admin role in `DATABASE_URL`.
 */
import { loadEnvFiles } from '../env.js';
import { createPgPoolDatabase, initDatabaseSchema, resolvePgPoolConfig } from './database.js';

loadEnvFiles();

if (process.env.DATABASE_URL?.trim().startsWith('pglite://')) {
  console.log('[Intrusion DB] pglite:// : schéma créé au démarrage du serveur, rien à synchroniser.');
} else {
  const db = createPgPoolDatabase(resolvePgPoolConfig(process.env));
  try {
    await initDatabaseSchema(db);
    console.log('[Intrusion DB] Schéma PostgreSQL synchronisé.');
  } finally {
    await db.close();
  }
}
