import { Module } from "@nestjs/common";
import { MacroController } from "./controller";
import { MacroPolicy } from "./policy";
import { MacroService } from "./service";

@Module({
  controllers: [MacroController],
  providers: [MacroService, MacroPolicy],
  exports: [MacroService],
})
export class MacroModule {}
