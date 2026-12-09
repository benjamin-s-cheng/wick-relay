import { Module } from "@nestjs/common";
import { AuditController } from "./controller";
import { AuditPolicy } from "./policy";
import { AuditService } from "./service";

@Module({
  controllers: [AuditController],
  providers: [AuditService, AuditPolicy],
  exports: [AuditService],
})
export class AuditModule {}
