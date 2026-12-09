export type AuditCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type AuditView = AuditCommand & { note: string };
