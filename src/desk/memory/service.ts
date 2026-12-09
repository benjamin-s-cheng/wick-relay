import { Injectable, NotFoundException } from "@nestjs/common";
import { MemoryPolicy } from "./policy";
import type { MemoryCommand, MemoryView } from "./types";

type Row = MemoryCommand & { updatedAt: string };

@Injectable()
export class MemoryService {
  private readonly rows = new Map<string, Row>();

  constructor(private readonly policy: MemoryPolicy) {}

  save(command: MemoryCommand): MemoryView {
    const detail = (command.detail || "").trim();
    const note = this.policy.decide("save", detail, command.priority);
    if (note.startsWith("block:")) throw new Error(note);
    const row: Row = {
      externalId: command.externalId.trim(),
      title: command.title.trim(),
      lane: command.lane.trim(),
      detail,
      openItem: true,
      priority: command.priority,
      updatedAt: new Date().toISOString(),
    };
    this.rows.set(row.externalId, row);
    return { ...row, note };
  }

  close(externalId: string, detail: string): MemoryView {
    const row = this.load(externalId);
    const note = this.policy.decide("close", detail, row.priority);
    if (note.startsWith("block:") || note.startsWith("hold:")) throw new Error(note);
    row.openItem = false;
    row.detail = detail.trim();
    row.updatedAt = new Date().toISOString();
    return { ...row, note };
  }

  reopen(externalId: string): MemoryView {
    const row = this.load(externalId);
    const note = this.policy.decide("reopen", row.detail || "", row.priority);
    if (note.startsWith("block:")) throw new Error(note);
    row.openItem = true;
    row.updatedAt = new Date().toISOString();
    return { ...row, note };
  }

  assign(externalId: string, lane: string): MemoryView {
    if (!lane || !lane.trim()) throw new Error("lane is required");
    const row = this.load(externalId);
    const note = this.policy.decide("assign", row.detail || "", row.priority);
    if (note.startsWith("block:")) throw new Error(note);
    row.lane = lane.trim();
    row.updatedAt = new Date().toISOString();
    return { ...row, note };
  }

  get(externalId: string): MemoryView {
    return { ...this.load(externalId), note: "allow:get" };
  }

  search(query: string, openOnly: boolean, limit: number): MemoryView[] {
    const needle = (query || "").toLowerCase();
    const cap = limit <= 0 ? 20 : Math.min(limit, 100);
    const found: MemoryView[] = [];
    for (const row of this.rows.values()) {
      if (openOnly && !row.openItem) continue;
      const hay = `${row.title} ${row.detail} ${row.lane}`.toLowerCase();
      if (needle && !hay.includes(needle)) continue;
      found.push({ ...row, note: "allow:search" });
      if (found.length >= cap) break;
    }
    return found;
  }

  sweep(): number {
    let closed = 0;
    for (const row of this.rows.values()) {
      if (!row.openItem || row.priority > 2) continue;
      const note = this.policy.decide("close", row.detail || "", row.priority);
      if (note.startsWith("block:") || note.startsWith("hold:")) continue;
      row.openItem = false;
      row.updatedAt = new Date().toISOString();
      closed += 1;
    }
    return closed;
  }

  seed(): void {
    if (this.rows.size > 0) return;
    for (let number = 1; number <= 24; number += 1) {
      this.save({
        externalId: "memory-wick-" + String(number).padStart(2, "0"),
        title: "memory edge " + number,
        lane: "memory",
        detail: "Seeded memory edge " + number + " for wick.",
        openItem: true,
        priority: 1 + (number % 5),
      });
    }
  }

  private load(externalId: string): Row {
    const row = this.rows.get(externalId);
    if (!row) throw new NotFoundException("missing " + externalId);
    return row;
  }
}
