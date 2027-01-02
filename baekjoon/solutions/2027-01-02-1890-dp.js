// https://www.acmicpc.net/problem/1890
// 점프
//
// N×N 격자에서 (0,0)에서 (N-1,N-1)까지 이동하는 경우의 수.
// 각 칸의 값만큼 오른쪽 또는 아래로 점프한다.
// dp[i][j] = (i,j)에 도달하는 경우의 수. 큰 수이므로 BigInt 사용.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const grid = [];
  for (let i = 0; i < n; i++) grid.push(lines[i + 1].trim().split(' ').map(Number));
  const dp = Array.from({ length: n }, () => new Array(n).fill(0n));
  dp[0][0] = 1n;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (dp[i][j] === 0n || grid[i][j] === 0) continue;
      const v = grid[i][j];
      if (i + v < n) dp[i + v][j] += dp[i][j];
      if (j + v < n) dp[i][j + v] += dp[i][j];
    }
  }
  return String(dp[n-1][n-1]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}