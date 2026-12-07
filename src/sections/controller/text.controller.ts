import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiParam } from "@nestjs/swagger";
import { PostSectionInputDto } from "../services/postSection/dto/postSectionInput.dto.js";
import { PostSectionService } from "../services/postSection/service/postSection.service.js";
import { PutSectionInputDto } from "../services/putSection/dto/putSectionInput.dto.js";
import { PutSectionService } from "../services/putSection/service/putSection.service.js";
import { GetSectionOutputDto } from "../services/getSection/dto/getSectionOutput.dto.js";
import { GetSectionService } from "../services/getSection/service/getText.service.js";
import { DeleteSectionService } from "../services/deleteSection/service/deleteText.service.js";
import { JwtAuthGuard } from "../../auth/guards/jwt.guard.js";

@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@Controller('sections')
export class SectionController {
    constructor(
        private readonly getSectionService: GetSectionService,
        private readonly postSectionService: PostSectionService,
        private readonly putSectionService: PutSectionService,
        private readonly deleteSectionService: DeleteSectionService
    ) {}

    @Get()
    async listAll() : Promise<GetSectionOutputDto[]> {
        return await this.getSectionService.execute();
    }

    @Post()
    async create(@Body() dto: PostSectionInputDto) : Promise<{ id: number }> {
        const id = await this.postSectionService.execute(dto);
        return { id };
    }

    @Put('/:id')
    async update(
        @Param('id', ParseIntPipe) id: number, 
        @Body() dto: PutSectionInputDto
    ) : Promise<void> {
        return await this.putSectionService.execute(dto, id);
    }

    @Delete('/:id')
    @ApiParam({ name: 'id', type: Number, description: 'ID do sectiono' })
    async delete(@Param('id', ParseIntPipe) id: number) : Promise<void> {
        return await this.deleteSectionService.execute(id);
    }
}