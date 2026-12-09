import { Module } from "@nestjs/common";
import { TicketController } from "./controller";
import { TicketPolicy } from "./policy";
import { TicketService } from "./service";

@Module({
  controllers: [TicketController],
  providers: [TicketService, TicketPolicy],
  exports: [TicketService],
})
export class TicketModule {}
