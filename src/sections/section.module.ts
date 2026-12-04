import { Module } from "@nestjs/common";
import { SectionServiceModule } from "./services/sectionService.module.js";

@Module({
    imports: [SectionServiceModule],
    exports: [SectionServiceModule]
})

export class SectionsModule {}