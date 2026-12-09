import { Module } from "@nestjs/common";
import { NoteController } from "./controller";
import { NotePolicy } from "./policy";
import { NoteService } from "./service";

@Module({
  controllers: [NoteController],
  providers: [NoteService, NotePolicy],
  exports: [NoteService],
})
export class NoteModule {}
