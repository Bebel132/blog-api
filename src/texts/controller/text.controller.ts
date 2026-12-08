import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, StreamableFile, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";
// import { TextService } from "./text.service.js";
// import { CreateTextDto } from "./dto/CreateText.dto.js";
// import { EditTextDto } from "./dto/EditText.dto.js";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOkResponse, ApiParam, ApiProduces } from "@nestjs/swagger";
import { GetTextService } from "../services/getText/service/getText.service.js";
import { PostTextInputDto } from "../services/postText/dto/postTextInput.dto.js";
import { PostTextService } from "../services/postText/service/postText.service.js";
import { PutTextInputDto } from "../services/putText/dto/putTextInput.dto.js";
import { PutTextService } from "../services/putText/service/putText.service.js";
import { DeleteTextService } from "../services/deleteText/service/deleteText.service.js";
import { GetTextOutputDto } from "../services/getText/dto/getTextOutput.dto.js";
import { GetImageService } from "../services/getImage/service/getImage.service.js";
import { PostImageService } from "../services/postImage/service/postImage.service.js";
import { DeleteImageService } from "../services/deleteImage/service/deleteImage.service.js";
import { JwtAuthGuard } from "../../auth/guards/jwt.guard.js";
import { PostImageInputDto } from "../services/postImage/dto/postImageInput.dto.js";
// import { JwtAuthGuard } from "../auth/jwt.guard.js";

@Controller('texts')
export class TextController {
    constructor(
        private readonly getTextService: GetTextService,
        private readonly postTextService: PostTextService,
        private readonly putTextService: PutTextService,
        private readonly deleteTextService: DeleteTextService,
        private readonly getImageService: GetImageService,
        private readonly postImageService: PostImageService,
        private readonly deleteImageService: DeleteImageService
    ) {}

    @Get()
    async listAll() : Promise<GetTextOutputDto[]> {
        return await this.getTextService.execute();
    }

    @Post()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    async create(@Body() dto: PostTextInputDto) : Promise<{ id: number }> {
        const id = await this.postTextService.execute(dto);
        return { id };
    }

    @Put('/:id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    async update(
        @Param('id', ParseIntPipe) id: number, 
        @Body() dto: PutTextInputDto
    ) : Promise<void> {
        return await this.putTextService.execute(dto, id);
    }

    @Delete('/:id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiParam({ name: 'id', type: Number, description: 'ID do texto' })
    async delete(@Param('id', ParseIntPipe) id: number) : Promise<void> {
        return await this.deleteTextService.execute(id);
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
    async getImage(@Param('id', ParseIntPipe) id: number) : Promise<StreamableFile | null> {
        const image = await this.getImageService.execute(id);
        if (!image) {
            return null;
        }
        return new StreamableFile(image, {
            type: 'image/jpeg',
            disposition: 'inline',
        });
    }

    @Post('/:id/image')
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
    async insertImage(
        @Param('id', ParseIntPipe) id: number,
        @UploadedFile() file: { buffer: Buffer },
        @Body() dto: PostImageInputDto
    ) : Promise<void> {
        await this.postImageService.execute(id, file.buffer, dto);
    }

    @Delete('/:id/image')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    async deleteImage(@Param('id', ParseIntPipe) id: number) : Promise<void> {
        await this.deleteImageService.execute(id);
    }
}