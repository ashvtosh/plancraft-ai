export interface PlanStep {
  id: number;
  title: string;
  description: string;
  type: 'file_creation' | 'code_block' | 'command';
  details: {
    filePath?: string;
    code?: string;
    command?: string;
  };
  isCompleted: boolean;
}

export interface AIPlan {
  id: string;
  title: string;
  steps: PlanStep[];
}

export type AppState = 'idle' | 'planning' | 'ready' | 'error';