// https://www.acmicpc.net/problem/2579
// 계단 오르기
//
// 계단을 오를 때 연속 3개를 밟을 수 없고 마지막 계단은 반드시 밟아야 한다.
// dp[i][1] = i번째를 혼자, dp[i][2] = 직전과 함께 밟았을 때 최대 점수.
// dp[i][1] = max(dp[i-2][1], dp[i-2][2]) + s[i]
// dp[i][2] = dp[i-1][1] + s[i]

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const s = [];
  for (let i = 1; i <= n; i++) s.push(parseInt(lines[i].trim(), 10));
  if (n === 1) return String(s[0]);
  if (n === 2) return String(s[0] + s[1]);
  const dp = Array.from({ length: n }, () => [0, 0, 0]);
  dp[0][1] = dp[0][2] = s[0];
  dp[1][1] = s[1];
  dp[1][2] = s[0] + s[1];
  for (let i = 2; i < n; i++) {
    dp[i][1] = Math.max(dp[i-2][1], dp[i-2][2]) + s[i];
    dp[i][2] = dp[i-1][1] + s[i];
  }
  return String(Math.max(dp[n-1][1], dp[n-1][2]));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}