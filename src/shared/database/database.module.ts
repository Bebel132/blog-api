import { Module, Global } from '@nestjs/common';
import Database from 'better-sqlite3';
import { join } from 'path';

export const DB_CONNECTION = 'DB_CONNECTION';

@Global()
@Module({
    providers: [
        {
            provide: DB_CONNECTION,
            useFactory: () => {
                const dbPath = join('src/shared/database/', 'blog.db');
                const db = new Database(dbPath);
                db.pragma('foreign_keys = ON');
                return db;
            }
        }
    ],
    exports: [DB_CONNECTION],
})

export class DatabaseModule {}