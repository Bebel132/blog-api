import { Module, Global } from '@nestjs/common';
import { DatabaseSync } from 'node:sqlite';
import { join } from 'path';
import { SQLiteWrapper } from './sqlite-wrapper.js';

export const DB_CONNECTION = 'DB_CONNECTION';

@Global()
@Module({
    providers: [
        {
            provide: DB_CONNECTION,
            useFactory: () => {
                const dbPath = join('src/shared/database/', 'blog.db');
                const db = new DatabaseSync(dbPath);
                db.exec('PRAGMA foreign_keys = ON');
                return new SQLiteWrapper(db);
            }
        }
    ],
    exports: [DB_CONNECTION],
})
export class DatabaseModule {}