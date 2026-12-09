export type PlaybookCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type PlaybookView = PlaybookCommand & { note: string };
