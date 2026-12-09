export type CustomerCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type CustomerView = CustomerCommand & { note: string };
