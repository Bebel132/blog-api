import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { GetPostDataDto } from "../dto/getPostData.dto.js";

@Injectable()
export class GetPostRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async getAllPosts() : Promise<GetPostDataDto[]> {
        return await this.db.all<GetPostDataDto>('SELECT * FROM Posts ORDER BY created_at DESC');
    }

    async getPublishedPosts(page: number) : Promise<GetPostDataDto[]> {
        return await this.db.all<GetPostDataDto>('SELECT * FROM Posts WHERE is_draft = 0 ORDER BY created_at DESC LIMIT 5 OFFSET ?', [page * 5]);
    }

    async getCount() : Promise<number> {
        const data = await this.db.get<{ count: number }>('SELECT COUNT(*) as count FROM Posts WHERE is_draft = 0');

        if (!data) {
            throw new Error('Failed to count published posts');
        }

        return data.count;
    }
}