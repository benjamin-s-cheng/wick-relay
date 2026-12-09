import { Module } from "@nestjs/common";
import { AttachmentController } from "./controller";
import { AttachmentPolicy } from "./policy";
import { AttachmentService } from "./service";

@Module({
  controllers: [AttachmentController],
  providers: [AttachmentService, AttachmentPolicy],
  exports: [AttachmentService],
})
export class AttachmentModule {}
