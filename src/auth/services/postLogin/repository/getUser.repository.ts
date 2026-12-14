import { Inject, Injectable } from "@nestjs/common";
import { DB_CONNECTION } from "../../../../shared/shared.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { GetUserDataDto } from "../dto/getUserData.dto.js";

@Injectable()
export class GetUserRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async findUser(email: string): Promise<GetUserDataDto | undefined> {
        const user = await this.db.get<GetUserDataDto | undefined>('SELECT * FROM users WHERE email = ?',[email]);

        return user && {
            id: user.id,
            email: user.email,
            passwordHash: user.passwordHash
        };
    }
}