import { Module } from "@nestjs/common";
import { AgentController } from "./controller";
import { AgentPolicy } from "./policy";
import { AgentService } from "./service";

@Module({
  controllers: [AgentController],
  providers: [AgentService, AgentPolicy],
  exports: [AgentService],
})
export class AgentModule {}
