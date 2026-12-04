import * as SQLite from 'expo-sqlite';

// O banco local é aberto uma vez só, na primeira consulta.
// Usa a abertura assíncrona: na web, a síncrona (openDatabaseSync) falha
// enquanto o worker do SQLite ainda está carregando.
let localDb: Promise<SQLite.SQLiteDatabase> | null = null;

export function getLocalDb(): Promise<SQLite.SQLiteDatabase> {
  localDb ??= openLocalDb().catch((error) => {
    // Se a abertura falhar, a próxima consulta tenta de novo.
    localDb = null;
    throw error;
  });
  return localDb;
}

async function openLocalDb(): Promise<SQLite.SQLiteDatabase> {
  const db = await SQLite.openDatabaseAsync('v-book.db');
  await db.execAsync(`CREATE TABLE IF NOT EXISTS book_page (
                book_id TEXT NOT NULL,
                number INTEGER NOT NULL,
                content TEXT NOT NULL,
                PRIMARY KEY (book_id, number)
            );

            CREATE TABLE IF NOT EXISTS reading_progress (
                book_id TEXT PRIMARY KEY NOT NULL,
                page INTEGER NOT NULL
            );`);
  return db;
}
