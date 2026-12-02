import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from "@nestjs/common";
import { SectionService } from "./section.service.js";
import { CreateSectionDto } from "./dto/CreateSection.dto.js";
import { EditSectionDto } from "./dto/EditSection.dto.js";
import { JwtAuthGuard } from "../auth/jwt.guard.js";
import { ApiBearerAuth } from "@nestjs/swagger";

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

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Post()
    create(@Body() Section: CreateSectionDto) {
        this.SectionService.create(Section);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Put('/:id')
    update(
        @Param('id') id: string, 
        @Body() Section: EditSectionDto
    ) {
        this.SectionService.update(id, Section);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Delete('/:id')
    delete(@Param('id') id: string) {
        this.SectionService.delete(id);
    }
}