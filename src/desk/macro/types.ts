export type MacroCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type MacroView = MacroCommand & { note: string };
