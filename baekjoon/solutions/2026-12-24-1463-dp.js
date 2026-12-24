// https://www.acmicpc.net/problem/1463
// 1로 만들기
//
// 정수 N에서 1을 빼거나, 2 또는 3으로 나누는 연산을 최소로 하여 1을 만드는 문제.
// dp[i] = i를 1로 만들기 위한 최소 연산 횟수.
// dp[i] = min(dp[i-1], dp[i/2], dp[i/3]) + 1

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const dp = new Array(n + 1).fill(Infinity);
  dp[1] = 0;
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + 1;
    if (i % 2 === 0) dp[i] = Math.min(dp[i], dp[i / 2] + 1);
    if (i % 3 === 0) dp[i] = Math.min(dp[i], dp[i / 3] + 1);
  }
  return String(dp[n]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}