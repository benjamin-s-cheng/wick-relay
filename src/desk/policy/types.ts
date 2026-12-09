export type PolicyCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type PolicyView = PolicyCommand & { note: string };
