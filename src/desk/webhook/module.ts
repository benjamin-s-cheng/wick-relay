import { Module } from "@nestjs/common";
import { WebhookController } from "./controller";
import { WebhookPolicy } from "./policy";
import { WebhookService } from "./service";

@Module({
  controllers: [WebhookController],
  providers: [WebhookService, WebhookPolicy],
  exports: [WebhookService],
})
export class WebhookModule {}
