import { Module } from "@nestjs/common";
import { DraftController } from "./controller";
import { DraftPolicy } from "./policy";
import { DraftService } from "./service";

@Module({
  controllers: [DraftController],
  providers: [DraftService, DraftPolicy],
  exports: [DraftService],
})
export class DraftModule {}
