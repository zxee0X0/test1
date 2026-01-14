
export interface TransformationResult {
  poetry: string;
  science: string;
  wisdom: string;
  futurism: string;
}

export type ViewMode = 'input' | 'processing' | 'result';

export interface HistoryItem {
  id: string;
  original: string;
  results: TransformationResult;
  timestamp: number;
}
