import * as SQLite from 'expo-sqlite';

export const localDb = SQLite.openDatabaseSync('v-book.db');
localDb.execSync(`CREATE TABLE IF NOT EXISTS book_page (
                book_id TEXT NOT NULL,
                number INTEGER NOT NULL,
                content TEXT NOT NULL,
                PRIMARY KEY (book_id, number)
            );

            CREATE TABLE IF NOT EXISTS reading_progress (
                book_id TEXT PRIMARY KEY NOT NULL,
                page INTEGER NOT NULL
            );`);
