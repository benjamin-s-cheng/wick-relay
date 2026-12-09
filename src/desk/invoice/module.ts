import { Module } from "@nestjs/common";
import { InvoiceController } from "./controller";
import { InvoicePolicy } from "./policy";
import { InvoiceService } from "./service";

@Module({
  controllers: [InvoiceController],
  providers: [InvoiceService, InvoicePolicy],
  exports: [InvoiceService],
})
export class InvoiceModule {}
