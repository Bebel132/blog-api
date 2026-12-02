import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from "@nestjs/common";
import { PostService } from "./post.service.js";
import { CreateEditPostDto } from "./dto/CreateEditPost.dto.js";
import { JwtAuthGuard } from "../auth/jwt.guard.js";
import { ApiBearerAuth } from "@nestjs/swagger";

@Controller('posts')
export class PostController {
    constructor(private readonly postService: PostService) {}
    
    @Get()
    listAll() {
        return this.postService.listAll();
    }

    @Get('/published')
    listAllPublished() {
        return this.postService.listAllPublished();
    }

    @Get('/:id')
    getById(@Param('id') id: string) {
        return this.postService.getById(id);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Post('/:id/publish')
    publish(@Param('id') id: string) {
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
        @Param('id') id: string, 
        @Body() post: CreateEditPostDto
    ) {
        this.postService.update(id, post);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Delete('/:id')
    delete(@Param('id') id: string) {
        this.postService.delete(id);
    }
}