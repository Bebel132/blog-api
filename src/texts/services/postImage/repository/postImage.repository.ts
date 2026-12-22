import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { PostImageInputDto } from "../dto/postImageInput.dto.js";

@Injectable()
export class PostImageRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }
    
    async postImage(textId: number, image: Buffer, dto: PostImageInputDto): Promise<void> {
        await this.db.run('UPDATE Texts SET image = ?, fileWidth = ?, fileHeight = ? WHERE id = ?', [image, dto.fileWidth ?? null, dto.fileHeight ?? null, textId]);
    }
}