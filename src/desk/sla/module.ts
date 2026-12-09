import { Module } from "@nestjs/common";
import { SlaController } from "./controller";
import { SlaPolicy } from "./policy";
import { SlaService } from "./service";

@Module({
  controllers: [SlaController],
  providers: [SlaService, SlaPolicy],
  exports: [SlaService],
})
export class SlaModule {}
