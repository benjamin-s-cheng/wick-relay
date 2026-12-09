export type AttachmentCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type AttachmentView = AttachmentCommand & { note: string };
