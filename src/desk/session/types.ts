export type SessionCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type SessionView = SessionCommand & { note: string };
