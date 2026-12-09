export type InvoiceCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type InvoiceView = InvoiceCommand & { note: string };
