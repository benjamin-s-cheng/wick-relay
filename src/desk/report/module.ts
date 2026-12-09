import { Module } from "@nestjs/common";
import { ReportController } from "./controller";
import { ReportPolicy } from "./policy";
import { ReportService } from "./service";

@Module({
  controllers: [ReportController],
  providers: [ReportService, ReportPolicy],
  exports: [ReportService],
})
export class ReportModule {}
