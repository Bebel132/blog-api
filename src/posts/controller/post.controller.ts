import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, StreamableFile, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";
// import { PostService } from "./post.service.js";
// import { CreatePostDto } from "./dto/CreatePost.dto.js";
// import { EditPostDto } from "./dto/EditPost.dto.js";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOkResponse, ApiParam, ApiProduces } from "@nestjs/swagger";
import { GetPostService } from "../services/getPost/service/getPost.service.js";
import { GetPostOutputDto } from "../services/getPost/dto/getPostOutput.dto.js";
import { PostPostService } from "../services/postPost/service/postPost.service.js";
import { PutPostService } from "../services/putPost/service/putPost.service.js";
import { DeletePostService } from "../services/deleteText/service/deletePost.service.js";
import { PostPostInputDto } from "../services/postPost/dto/postPostInput.dto.js";
import { PutPostInputDto } from "../services/putPost/dto/putPostInput.dto.js";
import { GetPostByIdOutputDto } from "../services/getPostById/dto/getPostByIdOutput.js";
import { GetPostByIdService } from "../services/getPostById/service/getPostById.service.js";
import { JwtAuthGuard } from "../../auth/guards/jwt.guard.js";
import { PublishPostService } from "../services/publishPost/service/publishPost.service.js";

@Controller('posts')
export class PostController {
    constructor(
        private readonly getPostService: GetPostService,
        private readonly getPostByIdService: GetPostByIdService,
        private readonly postPostService: PostPostService,
        private readonly putPostService: PutPostService,
        private readonly deletePostService: DeletePostService,
        private readonly publishPostService: PublishPostService
    ) {}

    @Get()
    async listAll() : Promise<GetPostOutputDto[]> {
        return await this.getPostService.execute();
    }

    @Get('/published')
    async listPublished(@Query('page', ParseIntPipe) page: number) : Promise<GetPostOutputDto[]> {
        return await this.getPostService.executePublished(page);
    }

    @Get('/:id')
    @ApiParam({ name: 'id', type: Number, description: 'ID do post' })
    async getById(@Param('id', ParseIntPipe) id: number) : Promise<GetPostByIdOutputDto> {
        return await this.getPostByIdService.execute(id);
    }

    @Get('/published/count')
    async getCount() : Promise<{ count: number }> {
        const count = await this.getPostService.getCount();
        return { count };
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Post()
    async create(@Body() dto: PostPostInputDto) : Promise<{ id: number }> {
        console.log(dto)
        const id = await this.postPostService.execute(dto);
        return { id };
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Put('/:id')
    async update(
        @Param('id', ParseIntPipe) id: number, 
        @Body() dto: PutPostInputDto
    ) : Promise<void> {
        return await this.putPostService.execute(dto, id);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Delete('/:id')
    @ApiParam({ name: 'id', type: Number, description: 'ID do post' })
    async delete(@Param('id', ParseIntPipe) id: number) : Promise<void> {
        return await this.deletePostService.execute(id);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Post('/publish/:id')
    async publish(@Param('id', ParseIntPipe) id: number) : Promise<void> {
        return await this.publishPostService.execute(id);
    }
}