import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module.js";
import { TextController } from "./text.controller.js";
import { TextService } from "./text.service.js";

@Module({
    imports: [DatabaseModule],
    controllers: [TextController],
    providers: [TextService],
})

export class TextsModule {}