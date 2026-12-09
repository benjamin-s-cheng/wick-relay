import { Module } from "@nestjs/common";
import { ContactController } from "./controller";
import { ContactPolicy } from "./policy";
import { ContactService } from "./service";

@Module({
  controllers: [ContactController],
  providers: [ContactService, ContactPolicy],
  exports: [ContactService],
})
export class ContactModule {}
