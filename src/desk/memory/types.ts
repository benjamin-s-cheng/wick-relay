export type MemoryCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type MemoryView = MemoryCommand & { note: string };
