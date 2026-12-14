import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { PutTextInputDto } from "../dto/putTextInput.dto.js";
import { PutTextOutputDto } from "../dto/putTextOutput.dto.js";

@Injectable()
export class PutTextRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async updateText(dto: PutTextInputDto, id: number): Promise<void> {
        await this.db.run('UPDATE Texts SET Content = ? WHERE id = ?', [dto.content, id]);
    }
}