export type NoteCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type NoteView = NoteCommand & { note: string };
