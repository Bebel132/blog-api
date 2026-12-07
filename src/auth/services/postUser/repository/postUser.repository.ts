import { Inject, Injectable } from "@nestjs/common";
import { DB_CONNECTION } from "../../../../shared/shared.module.js";
import betterSqlite3 from "better-sqlite3";
import { PostUserInputDto } from "../dto/postUserInput.dto.js";

@Injectable()
export class PostUserRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async createUser(dto: PostUserInputDto): Promise<void> {
        const stmt = this.db.prepare('INSERT INTO users (email, passwordHash) VALUES (?, ?)');
        await stmt.run(dto.email, dto.password);
    }
}