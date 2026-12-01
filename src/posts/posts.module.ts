import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module.js";
import { PostController } from "./post.controller.js";
import { PostService } from "./post.service.js";

@Module({
    imports: [DatabaseModule],
    controllers: [PostController],
    providers: [PostService],
})

export class PostsModule {}