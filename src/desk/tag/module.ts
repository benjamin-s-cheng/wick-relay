import { Module } from "@nestjs/common";
import { TagController } from "./controller";
import { TagPolicy } from "./policy";
import { TagService } from "./service";

@Module({
  controllers: [TagController],
  providers: [TagService, TagPolicy],
  exports: [TagService],
})
export class TagModule {}
