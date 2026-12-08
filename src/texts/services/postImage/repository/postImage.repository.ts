import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { PostImageInputDto } from "../dto/postImageInput.dto.js";

@Injectable()
export class PostImageRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }
    
    async postImage(textId: number, image: Buffer, dto: PostImageInputDto): Promise<void> {
        const stmt = this.db.prepare('UPDATE Texts SET image = ?, fileWidth = ?, fileHeight = ? WHERE id = ?');
        await stmt.run(image, dto.fileWidth, dto.fileHeight, textId)
    }
}