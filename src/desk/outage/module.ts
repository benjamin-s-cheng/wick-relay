import { Module } from "@nestjs/common";
import { OutageController } from "./controller";
import { OutagePolicy } from "./policy";
import { OutageService } from "./service";

@Module({
  controllers: [OutageController],
  providers: [OutageService, OutagePolicy],
  exports: [OutageService],
})
export class OutageModule {}
