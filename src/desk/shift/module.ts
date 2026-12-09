import { Module } from "@nestjs/common";
import { ShiftController } from "./controller";
import { ShiftPolicy } from "./policy";
import { ShiftService } from "./service";

@Module({
  controllers: [ShiftController],
  providers: [ShiftService, ShiftPolicy],
  exports: [ShiftService],
})
export class ShiftModule {}
