export type ShiftCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type ShiftView = ShiftCommand & { note: string };
