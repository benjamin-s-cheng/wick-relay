export type ReportCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type ReportView = ReportCommand & { note: string };
