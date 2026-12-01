import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { SectionService } from "./section.service.js";
import { CreateSectionDto } from "./dto/CreateSection.dto.js";
import { EditSectionDto } from "./dto/EditSection.dto.js";

@Controller('sections')
export class SectionController {
    constructor(private readonly SectionService: SectionService) {}

    @Get()
    listAll() {
        return this.SectionService.listAll();
    }

    @Get('/:id')
    getByPostId(@Param('id') id: string) {
        return this.SectionService.getByPostId(id);
    }

    @Post()
    create(@Body() Section: CreateSectionDto) {
        this.SectionService.create(Section);
    }

    @Put('/:id')
    update(
        @Param('id') id: string, 
        @Body() Section: EditSectionDto
    ) {
        this.SectionService.update(id, Section);
    }

    @Delete('/:id')
    delete(@Param('id') id: string) {
        this.SectionService.delete(id);
    }
}