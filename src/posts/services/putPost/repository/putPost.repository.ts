import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { PutPostInputDto } from "../dto/putPostInput.dto.js";
import { PutPostOutputDto } from "../dto/putPostOutput.dto.js";

@Injectable()
export class PutPostRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async updatePost(dto: PutPostInputDto, id: number): Promise<PutPostOutputDto> {
        await this.db.run('UPDATE Posts SET title = ? WHERE id = ?', [dto.title, id]);

        return {
            id: id,
            title: dto.title
        };
    }
}