export type CommentCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type CommentView = CommentCommand & { note: string };
