import { Body, Controller, Delete, Get, Param, Post, Put, StreamableFile, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";
import { TextService } from "./text.service.js";
import { CreateTextDto } from "./dto/CreateText.dto.js";
import { EditTextDto } from "./dto/EditText.dto.js";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOkResponse, ApiProduces } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt.guard.js";

@Controller('texts')
export class TextController {
    constructor(private readonly TextService: TextService) {}

    @Get()
    listAll() {
        return this.TextService.listAll();
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Post()
    create(@Body() Text: CreateTextDto) {
        this.TextService.create(Text);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Put('/:id')
    update(
        @Param('id') id: number, 
        @Body() Text: EditTextDto
    ) {
        this.TextService.update(id, Text);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Delete('/:id')
    delete(@Param('id') id: number) {
        this.TextService.delete(id);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @UseInterceptors(FileInterceptor('image'))
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
            image: { type: 'string', format: 'binary' },
            },
            required: ['image'],
        },
    })
    @Post('/:id/image')
    insertImage(
        @Param('id') id: number,
        @UploadedFile() file: { buffer: Buffer },
    ) {
        this.TextService.insertImage(id, file.buffer);
    }

    @Get('/:id/image')
    @ApiProduces("image/jpeg")
    @ApiOkResponse({
        description: 'Imagem do texto',
        content: {
            'image/jpeg': {
            schema: { type: 'string', format: 'binary' },
            },
        },
    })
    getImage(@Param('id') id: number) {
        const image = this.TextService.getImage(id);
        if (!image) {
            return null;
        }
        return new StreamableFile(image, {
            type: 'image/jpeg',
            disposition: 'inline',
        });
    }
}