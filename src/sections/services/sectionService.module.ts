import { Module } from "@nestjs/common";
import { DatabaseModule } from "../../shared/database/database.module.js";
import { SectionController } from "../controller/text.controller.js";
import { GetSectionRepository } from "./getSection/repository/getSection.repository.js";
import { PostSectionService } from "./postSection/service/postSection.service.js";
import { PostSectionRepository } from "./postSection/repository/postSection.repository.js";
import { PutSectionService } from "./putSection/service/putSection.service.js";
import { PutSectionRepository } from "./putSection/repository/putSection.repository.js";
import { DeleteSectionRepository } from "./deleteSection/repository/deleteSection.repository.js";
import { GetSectionService } from "./getSection/service/getText.service.js";
import { DeleteSectionService } from "./deleteSection/service/deleteText.service.js";

@Module({
    imports: [DatabaseModule],
    controllers: [SectionController],
    providers: [
        GetSectionService, 
        GetSectionRepository, 
        PostSectionService, 
        PostSectionRepository, 
        PutSectionService, 
        PutSectionRepository,
        DeleteSectionRepository,
        DeleteSectionService
    ],
})
export class SectionServiceModule {}