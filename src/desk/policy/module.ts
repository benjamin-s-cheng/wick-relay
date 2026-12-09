import { Module } from "@nestjs/common";
import { PolicyController } from "./controller";
import { PolicyPolicy } from "./policy";
import { PolicyService } from "./service";

@Module({
  controllers: [PolicyController],
  providers: [PolicyService, PolicyPolicy],
  exports: [PolicyService],
})
export class PolicyModule {}
