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
// import { JwtAuthGuard } from "../auth/jwt.guard.js";

@Controller('texts')
export class TextController {
    constructor(
        private readonly getTextService: GetTextService,
        private readonly postTextService: PostTextService,
        private readonly putTextService: PutTextService,
        private readonly deleteTextService: DeleteTextService
    ) {}

    @Get()
    async listAll() : Promise<GetTextOutputDto[]> {
        return await this.getTextService.execute();
    }

    @Post()
    async create(@Body() dto: PostTextInputDto) : Promise<{ id: number }> {
        const id = await this.postTextService.execute(dto);
        return { id };
    }

    @Put('/:id')
    async update(
        @Param('id', ParseIntPipe) id: number, 
        @Body() dto: PutTextInputDto
    ) : Promise<void> {
        return await this.putTextService.execute(dto, id);
    }

    @Delete('/:id')
    @ApiParam({ name: 'id', type: Number, description: 'ID do texto' })
    async delete(@Param('id', ParseIntPipe) id: number) : Promise<void> {
        return await this.deleteTextService.execute(id);
    }

    // @UseGuards(JwtAuthGuard)
    // @ApiBearerAuth()
    // @Post()
    // create(@Body() Text: CreateTextDto) {
    //     this.TextService.create(Text);
    // }

    // @UseGuards(JwtAuthGuard)
    // @ApiBearerAuth()
    // @Put('/:id')
    // update(
    //     @Param('id') id: number, 
    //     @Body() Text: EditTextDto
    // ) {
    //     this.TextService.update(id, Text);
    // }

    // @UseGuards(JwtAuthGuard)
    // @ApiBearerAuth()
    // @Delete('/:id')
    // delete(@Param('id') id: number) {
    //     this.TextService.delete(id);
    // }

    // @UseGuards(JwtAuthGuard)
    // @ApiBearerAuth()
    // @UseInterceptors(FileInterceptor('image'))
    // @ApiConsumes('multipart/form-data')
    // @ApiBody({
    //     schema: {
    //         type: 'object',
    //         properties: {
    //         image: { type: 'string', format: 'binary' },
    //         },
    //         required: ['image'],
    //     },
    // })
    // @Post('/:id/image')
    // insertImage(
    //     @Param('id') id: number,
    //     @UploadedFile() file: { buffer: Buffer },
    // ) {
    //     this.TextService.insertImage(id, file.buffer);
    // }

    // @Get('/:id/image')
    // @ApiProduces("image/jpeg")
    // @ApiOkResponse({
    //     description: 'Imagem do texto',
    //     content: {
    //         'image/jpeg': {
    //         schema: { type: 'string', format: 'binary' },
    //         },
    //     },
    // })
    // getImage(@Param('id') id: number) {
    //     const image = this.TextService.getImage(id);
    //     if (!image) {
    //         return null;
    //     }
    //     return new StreamableFile(image, {
    //         type: 'image/jpeg',
    //         disposition: 'inline',
    //     });
    // }
}