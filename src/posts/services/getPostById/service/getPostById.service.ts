import { Injectable } from "@nestjs/common";
import { GetPostByIdOutputDto } from "../dto/getPostByIdOutput.js";
import { GetPostByIdRepository } from "../repository/getPostById.repository.js";

@Injectable()
export class GetPostByIdService {
    constructor(private readonly getPostByIdRepository: GetPostByIdRepository) {}

    async execute(id: number) : Promise<GetPostByIdOutputDto> {
        return await this.getPostByIdRepository.getPostById(id);
    }
}