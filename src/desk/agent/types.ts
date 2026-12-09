export type AgentCommand = {
  externalId: string;
  title: string;
  lane: string;
  detail?: string;
  openItem: boolean;
  priority: number;
};

export type AgentView = AgentCommand & { note: string };
