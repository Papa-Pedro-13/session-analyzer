export interface SessionStats {
  jsErrors: number;
  consoleErrors: number;
  failedRequests: number;
  pendingRequests: number;
  p95RequestMs: number;
  rageClicks: number;
  deadClicks: number;
}

export interface SessionModel {
  id: string;
  startedAt: number;
  durationMs: number;
  entryUrl: string;
  lastRoute: string;
  eventCount: number;
  stats: SessionStats;
  corrupted: boolean;
  severity: number;
}
