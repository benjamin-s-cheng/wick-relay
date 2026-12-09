export type SlaCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type SlaView = SlaCommand & { note: string };
