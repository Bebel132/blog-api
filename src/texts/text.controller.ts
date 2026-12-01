import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { TextService } from "./text.service.js";
import { CreateTextDto } from "./dto/CreateText.dto.js";
import { EditTextDto } from "./dto/EditText.dto.js";

@Controller('texts')
export class TextController {
    constructor(private readonly TextService: TextService) {}

    @Get()
    listAll() {
        return this.TextService.listAll();
    }

    @Get('/:id')
    getBySectionId(@Param('id') id: string) {
        return this.TextService.getBySectionId(id);
    }

    @Post()
    create(@Body() Text: CreateTextDto) {
        this.TextService.create(Text);
    }

    @Put('/:id')
    update(
        @Param('id') id: string, 
        @Body() Text: EditTextDto
    ) {
        this.TextService.update(id, Text);
    }

    @Delete('/:id')
    delete(@Param('id') id: string) {
        this.TextService.delete(id);
    }
}