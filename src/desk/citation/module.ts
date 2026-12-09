import { Module } from "@nestjs/common";
import { CitationController } from "./controller";
import { CitationPolicy } from "./policy";
import { CitationService } from "./service";

@Module({
  controllers: [CitationController],
  providers: [CitationService, CitationPolicy],
  exports: [CitationService],
})
export class CitationModule {}
