import { Module } from "@nestjs/common";
import { PlaybookController } from "./controller";
import { PlaybookPolicy } from "./policy";
import { PlaybookService } from "./service";

@Module({
  controllers: [PlaybookController],
  providers: [PlaybookService, PlaybookPolicy],
  exports: [PlaybookService],
})
export class PlaybookModule {}
