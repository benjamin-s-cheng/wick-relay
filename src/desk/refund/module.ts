import { Module } from "@nestjs/common";
import { RefundController } from "./controller";
import { RefundPolicy } from "./policy";
import { RefundService } from "./service";

@Module({
  controllers: [RefundController],
  providers: [RefundService, RefundPolicy],
  exports: [RefundService],
})
export class RefundModule {}
