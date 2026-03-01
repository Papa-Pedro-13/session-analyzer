export interface SeverityInput {
  jsErrors: number;
  consoleErrors: number;
  failedRequests: number;
  pendingRequests: number;
  rageClicks: number;
  deadClicks: number;
  corrupted: boolean;
}

const log = (v: number) => Math.log1p(v);

/**
 * Формула:
 * - логарифм для подавления выбросов
 * - jsErrors > failedRequests > pending > UX
 * - corrupted = сильный мультипликатор
 */
export const calculateSeverity = (input: SeverityInput): number => {
  const {
    jsErrors,
    consoleErrors,
    failedRequests,
    pendingRequests,
    rageClicks,
    deadClicks,
    corrupted,
  } = input;

  const base =
    10 * log(jsErrors) +
    6 * log(failedRequests) +
    5 * log(pendingRequests) +
    3 * log(consoleErrors) +
    2 * log(rageClicks) +
    1 * log(deadClicks);

  const saturated = 100 * (1 - Math.exp(-base / 50));

  return corrupted ? saturated * 1.8 + 20 : saturated;
};
