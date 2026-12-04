import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, StreamableFile, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";
// import { PostService } from "./post.service.js";
// import { CreatePostDto } from "./dto/CreatePost.dto.js";
// import { EditPostDto } from "./dto/EditPost.dto.js";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOkResponse, ApiParam, ApiProduces } from "@nestjs/swagger";
import { GetPostService } from "../services/getPost/service/getPost.service.js";
import { GetPostOutputDto } from "../services/getPost/dto/getPostOutput.dto.js";
import { PostPostService } from "../services/postText/service/postPost.service.js";
import { PutPostService } from "../services/putText/service/putPost.service.js";
import { DeletePostService } from "../services/deleteText/service/deletePost.service.js";
import { PostPostInputDto } from "../services/postText/dto/postPostInput.dto.js";
import { PutPostInputDto } from "../services/putText/dto/putPostInput.dto.js";
import { GetPostByIdOutputDto } from "../services/getPostById/dto/getPostByIdOutput.js";
import { GetPostByIdService } from "../services/getPostById/service/getPostById.service.js";

@Controller('posts')
export class PostController {
    constructor(
        private readonly getPostService: GetPostService,
        private readonly getPostByIdService: GetPostByIdService,
        private readonly postPostService: PostPostService,
        private readonly putPostService: PutPostService,
        private readonly deletePostService: DeletePostService
    ) {}

    @Get()
    async listAll() : Promise<GetPostOutputDto[]> {
        return await this.getPostService.execute();
    }

    @Get('/:id')
    @ApiParam({ name: 'id', type: Number, description: 'ID do posto' })
    async getById(@Param('id', ParseIntPipe) id: number) : Promise<GetPostByIdOutputDto> {
        return await this.getPostByIdService.execute(id);
    }

    @Post()
    async create(@Body() dto: PostPostInputDto) : Promise<{ id: number }> {
        console.log(dto)
        const id = await this.postPostService.execute(dto);
        return { id };
    }

    @Put('/:id')
    async update(
        @Param('id', ParseIntPipe) id: number, 
        @Body() dto: PutPostInputDto
    ) : Promise<void> {
        return await this.putPostService.execute(dto, id);
    }

    @Delete('/:id')
    @ApiParam({ name: 'id', type: Number, description: 'ID do posto' })
    async delete(@Param('id', ParseIntPipe) id: number) : Promise<void> {
        return await this.deletePostService.execute(id);
    }

    // @UseGuards(JwtAuthGuard)
    // @ApiBearerAuth()
    // @Post()
    // create(@Body() Post: CreatePostDto) {
    //     this.PostService.create(Post);
    // }

    // @UseGuards(JwtAuthGuard)
    // @ApiBearerAuth()
    // @Put('/:id')
    // update(
    //     @Param('id') id: number, 
    //     @Body() Post: EditPostDto
    // ) {
    //     this.PostService.update(id, Post);
    // }

    // @UseGuards(JwtAuthGuard)
    // @ApiBearerAuth()
    // @Delete('/:id')
    // delete(@Param('id') id: number) {
    //     this.PostService.delete(id);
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
    //     this.PostService.insertImage(id, file.buffer);
    // }

    // @Get('/:id/image')
    // @ApiProduces("image/jpeg")
    // @ApiOkResponse({
    //     description: 'Imagem do posto',
    //     content: {
    //         'image/jpeg': {
    //         schema: { type: 'string', format: 'binary' },
    //         },
    //     },
    // })
    // getImage(@Param('id') id: number) {
    //     const image = this.PostService.getImage(id);
    //     if (!image) {
    //         return null;
    //     }
    //     return new StreamableFile(image, {
    //         type: 'image/jpeg',
    //         disposition: 'inline',
    //     });
    // }
}