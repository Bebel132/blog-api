import { Module } from "@nestjs/common";
import { DatabaseModule } from "../../shared/database/database.module.js";
import { TextController } from "../controller/text.controller.js";
import { GetTextService } from "./getText/service/getText.service.js";
import { GetTextRepository } from "./getText/repository/getText.repository.js";
import { PostTextService } from "./postText/service/postText.service.js";
import { PostTextRepository } from "./postText/repository/postText.repository.js";
import { PutTextService } from "./putText/service/putText.service.js";
import { PutTextRepository } from "./putText/repository/putText.repository.js";
import { DeleteTextRepository } from "./deleteText/repository/deleteText.repository.js";
import { DeleteTextService } from "./deleteText/service/deleteText.service.js";
import { GetImageService } from "./getImage/service/getImage.service.js";
import { GetImageRepository } from "./getImage/repository/getImage.repository.js";
import { PostImageService } from "./postImage/service/postImage.service.js";
import { PostImageRepository } from "./postImage/repository/postImage.repository.js";
import { DeleteImageService } from "./deleteImage/service/deleteImage.service.js";
import { DeleteImageRepository } from "./deleteImage/repository/deleteImage.repository.js";

@Module({
    imports: [DatabaseModule],
    controllers: [TextController],
    providers: [
        GetTextService, 
        GetTextRepository, 
        PostTextService, 
        PostTextRepository, 
        PutTextService, 
        PutTextRepository,
        DeleteTextRepository,
        DeleteTextService,
        GetImageService,
        GetImageRepository,
        PostImageService,
        PostImageRepository,
        DeleteImageService,
        DeleteImageRepository
    ],
})
export class TextServiceModule {}