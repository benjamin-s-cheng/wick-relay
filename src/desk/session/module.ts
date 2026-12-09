import { Module } from "@nestjs/common";
import { SessionController } from "./controller";
import { SessionPolicy } from "./policy";
import { SessionService } from "./service";

@Module({
  controllers: [SessionController],
  providers: [SessionService, SessionPolicy],
  exports: [SessionService],
})
export class SessionModule {}
