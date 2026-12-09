export type DraftCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type DraftView = DraftCommand & { note: string };
