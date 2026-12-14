import { Inject, Injectable } from "@nestjs/common";
import { DB_CONNECTION } from "../../../../shared/shared.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { PostUserInputDto } from "../dto/postUserInput.dto.js";

@Injectable()
export class PostUserRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async createUser(dto: PostUserInputDto): Promise<void> {
        await this.db.run('INSERT INTO users (email, passwordHash) VALUES (?, ?)', [dto.email, dto.password]);
    }
}