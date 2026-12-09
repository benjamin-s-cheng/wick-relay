import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { TagService } from "./service";
import type { TagCommand } from "./types";

@Controller("tag")
export class TagController {
  constructor(private readonly service: TagService) {}

  @Post()
  save(@Body() command: TagCommand) {
    return this.service.save(command);
  }

  @Post(":externalId/close")
  close(@Param("externalId") externalId: string, @Body() body: { detail?: string }) {
    return this.service.close(externalId, body?.detail || "");
  }

  @Post(":externalId/reopen")
  reopen(@Param("externalId") externalId: string) {
    return this.service.reopen(externalId);
  }

  @Post(":externalId/assign")
  assign(@Param("externalId") externalId: string, @Body() body: { lane?: string }) {
    return this.service.assign(externalId, body?.lane || "");
  }

  @Get(":externalId")
  get(@Param("externalId") externalId: string) {
    return this.service.get(externalId);
  }

  @Get()
  search(
    @Query("q") query = "",
    @Query("open") openOnly = "true",
    @Query("limit") limit = "20",
  ) {
    return this.service.search(query, openOnly !== "false", Number(limit));
  }

  @Post("sweep")
  sweep() {
    return { closed: this.service.sweep() };
  }
}
