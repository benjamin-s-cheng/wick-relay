import { Module } from "@nestjs/common";
import { CustomerController } from "./controller";
import { CustomerPolicy } from "./policy";
import { CustomerService } from "./service";

@Module({
  controllers: [CustomerController],
  providers: [CustomerService, CustomerPolicy],
  exports: [CustomerService],
})
export class CustomerModule {}
