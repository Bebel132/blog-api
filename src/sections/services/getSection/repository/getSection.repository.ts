import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { GetSectionOutputDto } from "../dto/getSectionOutput.dto.js";

@Injectable()
export class GetSectionRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async getSections() : Promise<GetSectionOutputDto[]> {
        const stmt = this.db.prepare('SELECT * FROM Sections');
        const data = await stmt.all() as GetSectionOutputDto[];
        return data;
    }
}