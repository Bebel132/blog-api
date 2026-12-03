import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from "@nestjs/common";
import { PostService } from "./post.service.js";
import { CreateEditPostDto } from "./dto/CreateEditPost.dto.js";
import { JwtAuthGuard } from "../auth/jwt.guard.js";
import { ApiBearerAuth } from "@nestjs/swagger";

@Controller('posts')
export class PostController {
    constructor(private readonly postService: PostService) {}
    
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Get()
    listAll() {
        return this.postService.listAll();
    }

    @Get('/published')
    listAllPublished() {
        return this.postService.listAllPublished();
    }

    @Get('/:id')
    getById(@Param('id') id: number) {
        return this.postService.getById(id);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Post('/:id/publish')
    publish(@Param('id') id: number) {
        this.postService.publish(id);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Post()
    create(@Body() post: CreateEditPostDto) {
        this.postService.create(post);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Put('/:id')
    update(
        @Param('id') id: number, 
        @Body() post: CreateEditPostDto
    ) {
        this.postService.update(id, post);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Delete('/:id')
    delete(@Param('id') id: number) {
        this.postService.delete(id);
    }
}