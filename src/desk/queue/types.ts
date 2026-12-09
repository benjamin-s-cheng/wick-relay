export type QueueCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type QueueView = QueueCommand & { note: string };
