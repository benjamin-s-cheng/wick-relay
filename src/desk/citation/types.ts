export type CitationCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type CitationView = CitationCommand & { note: string };
