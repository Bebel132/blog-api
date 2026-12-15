import { Inject, Injectable } from "@nestjs/common";
import { DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { GetPostDataDto } from "../../getPost/dto/getPostData.dto.js";
import { GetSectionWithTextsDataDto } from "../../../../sections/services/getSection/dto/getSectionData.dto.js";
import { GetTextDataDto } from "../../../../texts/services/getText/dto/getTextData.dto.js";

@Injectable()
export class GetPostByIdRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async getSectionsByPostId(postId: number) : Promise<GetSectionWithTextsDataDto[]> {
        return await this.db.all<GetSectionWithTextsDataDto>('SELECT * FROM Sections WHERE postId = ?', [postId]);
    }

    async getTextsBySectionId(sectionId: number) : Promise<GetTextDataDto[]> {
        return await this.db.all<GetTextDataDto>('SELECT * FROM Texts WHERE sectionId = ?', [sectionId]);
    }

    async getPostById(id: number) : Promise<GetPostDataDto | undefined> {
        return await this.db.get<GetPostDataDto>('SELECT * FROM Posts WHERE id = ?', [id]);
    }
}