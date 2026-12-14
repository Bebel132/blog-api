import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { GetPostByIdOutputDto } from "../dto/getPostByIdOutput.js";
import { GetPostDataDto } from "../../getPost/dto/getPostData.dto.js";
import { GetSectionWithTextsDataDto } from "../../../../sections/services/getSection/dto/getSectionData.dto.js";
import { GetTextDataDto } from "../../../../texts/services/getText/dto/getTextData.dto.js";

@Injectable()
export class GetPostByIdRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async getPostById(id: number) : Promise<GetPostByIdOutputDto> {
        const post = await this.db.get<GetPostDataDto>('SELECT * FROM Posts WHERE id = ?', [id]);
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

        const sections = await this.db.all<GetSectionWithTextsDataDto>('SELECT * FROM Sections WHERE postId = ?', [id]);
        
        // como o forEach não espera o await, precisamos usar um for...of para garantir que os textos sejam carregados antes de retornar o objeto
        for (const section of sections) {
            obj.sections.push(section);
            
            section.texts = [];
            const texts = await this.db.all<GetTextDataDto>('SELECT * FROM Texts WHERE sectionId = ?', [section.id]);

            for (const text of texts) {
                section.texts.push({
                    id: text.id,
                    sectionId: text.sectionId,
                    content: text.content,
                    withImage: text.image === null ? false : true,
                    created_at: text.created_at,
                    fileWidth: text.fileWidth,
                    fileHeight: text.fileHeight
                });
            };
        };

        return obj;
    }
}