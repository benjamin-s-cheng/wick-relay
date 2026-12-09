import { Module } from "@nestjs/common";
import { CommentController } from "./controller";
import { CommentPolicy } from "./policy";
import { CommentService } from "./service";

@Module({
  controllers: [CommentController],
  providers: [CommentService, CommentPolicy],
  exports: [CommentService],
})
export class CommentModule {}
