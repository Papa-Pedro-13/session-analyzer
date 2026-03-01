export type EventCategory =
  | 'navigation'
  | 'ui'
  | 'network'
  | 'error'
  | 'console'
  | 'performance'
  | 'unknown';

export interface TimelineEvent {
  id: string;
  ts: number;
  type: string;
  category: EventCategory;
  requestId?: string;
  isPending?: boolean;
  raw: unknown;
  stableIndex: number;
}
