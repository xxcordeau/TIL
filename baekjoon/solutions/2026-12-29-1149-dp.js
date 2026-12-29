// https://www.acmicpc.net/problem/1149
// RGB거리
//
// N개의 집을 각각 R/G/B로 칠하되, 인접한 집은 같은 색이면 안 된다.
// dp[i][c] = i번째 집을 c색으로 칠했을 때 최소 비용.
// dp[i][0] = cost[i][0] + min(dp[i-1][1], dp[i-1][2])

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const dp = [];
  for (let i = 1; i <= n; i++) dp.push(lines[i].trim().split(' ').map(Number));
  for (let i = 1; i < n; i++) {
    dp[i][0] += Math.min(dp[i-1][1], dp[i-1][2]);
    dp[i][1] += Math.min(dp[i-1][0], dp[i-1][2]);
    dp[i][2] += Math.min(dp[i-1][0], dp[i-1][1]);
  }
  return String(Math.min(...dp[n-1]));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}