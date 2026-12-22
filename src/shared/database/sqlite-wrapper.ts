import type { DatabaseSync, SQLInputValue } from 'node:sqlite';

export class SQLiteWrapper {
    constructor(private db: DatabaseSync) {}

    async run(sql: string, params: SQLInputValue[] = []): Promise<void> {
        this.db.prepare(sql).run(...params);
    }

    async get<T = unknown>(
        sql: string,
        params: SQLInputValue[] = [],
    ): Promise<T | undefined> {
        return this.db.prepare(sql).get(...params) as T | undefined;
    }

    async all<T = unknown>(sql: string, params: SQLInputValue[] = []): Promise<T[]> {
        return this.db.prepare(sql).all(...params) as T[];
    }

    async exec(sql: string): Promise<void> {
        this.db.exec(sql);
    }
}