export type WebhookCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type WebhookView = WebhookCommand & { note: string };
