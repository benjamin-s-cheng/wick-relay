import { Module } from "@nestjs/common";
import { ReceiptController } from "./controller";
import { ReceiptPolicy } from "./policy";
import { ReceiptService } from "./service";

@Module({
  controllers: [ReceiptController],
  providers: [ReceiptService, ReceiptPolicy],
  exports: [ReceiptService],
})
export class ReceiptModule {}
