export type ContactCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type ContactView = ContactCommand & { note: string };
