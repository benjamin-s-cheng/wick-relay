export type ReceiptCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type ReceiptView = ReceiptCommand & { note: string };
