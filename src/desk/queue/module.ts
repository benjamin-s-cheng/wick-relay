import { Module } from "@nestjs/common";
import { QueueController } from "./controller";
import { QueuePolicy } from "./policy";
import { QueueService } from "./service";

@Module({
  controllers: [QueueController],
  providers: [QueueService, QueuePolicy],
  exports: [QueueService],
})
export class QueueModule {}
