import { DeskModule } from "./desk/desk.module";
import { Module } from "@nestjs/common";
import { MessagesController } from "./messages.controller";

@Module({
  imports: [DeskModule],
  controllers: [MessagesController],
})
export class AppModule {}
