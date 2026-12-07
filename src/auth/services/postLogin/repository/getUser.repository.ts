import { Inject, Injectable } from "@nestjs/common";
import { DB_CONNECTION } from "../../../../shared/shared.module.js";
import betterSqlite3 from "better-sqlite3";
import { GetUserDataDto } from "../dto/getUserData.dto.js";

@Injectable()
export class GetUserRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async findUser(email: string): Promise<GetUserDataDto | undefined> {
        const user = this.db.prepare('SELECT * FROM users WHERE email = ?').get(email) as GetUserDataDto | undefined;
        
        return user && {
            id: user.id,
            email: user.email,
            passwordHash: user.passwordHash
        };
    }
}