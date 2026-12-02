import { Inject, Injectable } from "@nestjs/common";
import { DB_CONNECTION } from "../database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { User } from "./user.model.js";

@Injectable()
export class UserService {
    constructor(
        @Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database
    ) {}

    create(user: { email: string; passwordHash: string }): void {
        const stmt = this.db.prepare('INSERT INTO users (email, passwordHash) VALUES (?, ?)');
        stmt.run(user.email, user.passwordHash);
    }

    findByEmail(email: string): User | undefined {
        const stmt = this.db.prepare('SELECT * FROM users WHERE email = ?');
        const user = stmt.get(email);
        return user as User | undefined;
    }
}