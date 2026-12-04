import { Module } from "@nestjs/common";
import { PostServiceModule } from "./services/postService.module.js";

@Module({
    imports: [PostServiceModule],
    exports: [PostServiceModule]
})

export class PostsModule {}