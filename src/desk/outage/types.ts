export type OutageCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type OutageView = OutageCommand & { note: string };
