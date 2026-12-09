export type RefundCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type RefundView = RefundCommand & { note: string };
