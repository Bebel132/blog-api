import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { GetSectionOutputDto } from "../dto/getSectionOutput.dto.js";

@Injectable()
export class GetSectionRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async getSections() : Promise<GetSectionOutputDto[]> {
        return await this.db.all<GetSectionOutputDto>('SELECT * FROM Sections');
    }
}