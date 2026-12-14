import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { GetTextDataDto } from "../dto/getTextData.dto.js";

@Injectable()
export class GetTextRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async getTexts() : Promise<GetTextDataDto[]> {
        return await this.db.all<GetTextDataDto>('SELECT * FROM Texts');
    }
}