import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module.js";
import { SectionController } from "./section.controller.js";
import { SectionService } from "./section.service.js";

@Module({
    imports: [DatabaseModule],
    controllers: [SectionController],
    providers: [SectionService],
})

export class SectionsModule {}