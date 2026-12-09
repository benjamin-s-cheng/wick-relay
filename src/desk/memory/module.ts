import { Module } from "@nestjs/common";
import { MemoryController } from "./controller";
import { MemoryPolicy } from "./policy";
import { MemoryService } from "./service";

@Module({
  controllers: [MemoryController],
  providers: [MemoryService, MemoryPolicy],
  exports: [MemoryService],
})
export class MemoryModule {}
