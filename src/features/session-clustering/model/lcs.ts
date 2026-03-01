export const buildLCSMatrix = (a: string[], b: string[]) => {
  const m = a.length;
  const n = b.length;

  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array(n + 1).fill(0),
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  return dp;
};
export const backtrackDiff = (dp: number[][], a: string[], b: string[]) => {
  const result: { left?: string; right?: string }[] = [];

  let i = a.length;
  let j = b.length;

  while (i > 0 && j > 0) {
    if (a[i - 1] === b[j - 1]) {
      result.unshift({
        left: a[i - 1],
        right: b[j - 1],
      });
      i--;
      j--;
    } else if (dp[i - 1][j] > dp[i][j - 1]) {
      result.unshift({ left: a[i - 1] });
      i--;
    } else {
      result.unshift({ right: b[j - 1] });
      j--;
    }
  }

  while (i > 0) {
    result.unshift({ left: a[i - 1] });
    i--;
  }

  while (j > 0) {
    result.unshift({ right: b[j - 1] });
    j--;
  }

  return result;
};
