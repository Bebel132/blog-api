import { Module } from "@nestjs/common";
import { DatabaseModule } from "../../shared/database/database.module.js";
import { PostController } from "../controller/post.controller.js";
import { GetPostService } from "./getPost/service/getPost.service.js";
import { GetPostRepository } from "./getPost/repository/getPost.repository.js";
import { PostPostService } from "./postPost/service/postPost.service.js";
import { PostPostRepository } from "./postPost/repository/postPost.repository.js";
import { PutPostService } from "./putPost/service/putPost.service.js";
import { PutPostRepository } from "./putPost/repository/putPost.repository.js";
import { DeletePostRepository } from "./deleteText/repository/deletePost.repository.js";
import { DeletePostService } from "./deleteText/service/deletePost.service.js";
import { GetPostByIdRepository } from "./getPostById/repository/getPostById.repository.js";
import { GetPostByIdService } from "./getPostById/service/getPostById.service.js";
import { PublishPostService } from "./publishPost/service/publishPost.service.js";
import { PublishPostRepository } from "./publishPost/repository/publishPost.repository.js";

@Module({
    imports: [DatabaseModule],
    controllers: [PostController],
    providers: [
        GetPostService,
        GetPostRepository,
        GetPostByIdService,
        GetPostByIdRepository,
        PostPostService,
        PostPostRepository,
        PutPostService,
        PutPostRepository,
        DeletePostRepository,
        DeletePostService,
        PublishPostService,
        PublishPostRepository
    ],
})
export class PostServiceModule {}