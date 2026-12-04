import { Module } from "@nestjs/common";
import { TextServiceModule } from "./services/textService.module.js";

@Module({
    imports: [TextServiceModule],
    exports: [TextServiceModule]
})

export class TextsModule {}