import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { GetPostByIdOutputDto } from "../dto/getPostByIdOutput.js";
import { GetPostDataDto } from "../../getPost/dto/getPostData.dto.js";
import { GetSectionWithTextsDataDto } from "../../../../sections/services/getSection/dto/getSectionData.dto.js";
import { GetTextDataDto } from "../../../../texts/services/getText/dto/getTextData.dto.js";

@Injectable()
export class GetPostByIdRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async getPostById(id: number) : Promise<GetPostByIdOutputDto> {
        const post = this.db.prepare('SELECT * FROM Posts WHERE id = ?').get(id) as GetPostDataDto;
        if (!post) {
            throw new Error(`Post with id ${id} not found`);
        }

        let obj = {} as GetPostByIdOutputDto;
        obj.id = post.id;
        obj.title = post.title;
        obj.published_at = post.published_at;
        obj.created_at = post.created_at;
        obj.is_draft = post.is_draft;
        obj.sections = [];

        const sections = this.db.prepare('SELECT * FROM Sections WHERE postId = ?').all(id) as GetSectionWithTextsDataDto[];
        
        sections.forEach(section => {
            obj.sections.push(section);
            
            section.texts = [];
            const texts = this.db.prepare('SELECT * FROM Texts WHERE sectionId = ?').all(section.id) as GetTextDataDto[];
            section.texts = texts.map(text => {
                return {
                    id: text.id,
                    sectionId: text.sectionId,
                    content: text.content,
                    withImage: text.image === null ? false : true,
                    created_at: text.created_at,
                    fileWidth: text.fileWidth,
                    fileHeight: text.fileHeight
                };
            });
        });

        return obj;
    }
}