import { buildLCSMatrix } from './lcs';

export const calculateSimilarity = (a: string[], b: string[]) => {
  const dp = buildLCSMatrix(a, b);
  const lcsLength = dp[a.length][b.length];

  return lcsLength / Math.max(a.length, b.length);
};
