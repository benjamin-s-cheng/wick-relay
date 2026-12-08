import { Body, Controller, Get, Post } from "@nestjs/common";
import { draft } from "./relay";

@Controller()
export class MessagesController {
  @Get("health")
  health() {
    return { ok: true, service: "wick-relay" };
  }

  @Post("messages")
  messages(@Body() body: { text?: string }) {
    const text = (body?.text || "").trim();
    if (!text) return { error: "text is required" };
    return draft(text);
  }
}
