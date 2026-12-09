import { Module } from "@nestjs/common";
import { HandoffController } from "./controller";
import { HandoffPolicy } from "./policy";
import { HandoffService } from "./service";

@Module({
  controllers: [HandoffController],
  providers: [HandoffService, HandoffPolicy],
  exports: [HandoffService],
})
export class HandoffModule {}
