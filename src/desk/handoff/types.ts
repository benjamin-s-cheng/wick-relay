export type HandoffCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type HandoffView = HandoffCommand & { note: string };
