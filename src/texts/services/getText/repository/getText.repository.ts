import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { GetTextDataDto } from "../dto/getTextData.dto.js";

@Injectable()
export class GetTextRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async getTexts() : Promise<GetTextDataDto[]> {
        const stmt = this.db.prepare('SELECT * FROM Texts');
        const data = await stmt.all() as GetTextDataDto[];
        return data;
    }
}