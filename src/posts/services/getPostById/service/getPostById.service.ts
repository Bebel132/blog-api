import { Injectable } from "@nestjs/common";
import { GetPostByIdOutputDto } from "../dto/getPostByIdOutput.js";
import { GetPostByIdRepository } from "../repository/getPostById.repository.js";

@Injectable()
export class GetPostByIdService {
    constructor(
        private readonly getPostByIdRepository: GetPostByIdRepository
    ) {}

    async execute(id: number) : Promise<GetPostByIdOutputDto> {
        const post = await this.getPostByIdRepository.getPostById(id);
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

        const sections = await this.getPostByIdRepository.getSectionsByPostId(id);
         
        // como o forEach não espera o await, precisamos usar um for...of para garantir que os textos sejam carregados antes de retornar o objeto
        for (const section of sections) {
            obj.sections.push(section);
            
            section.texts = [];
            const texts = await this.getPostByIdRepository.getTextsBySectionId(section.id);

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