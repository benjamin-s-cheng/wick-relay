export type TicketCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type TicketView = TicketCommand & { note: string };
