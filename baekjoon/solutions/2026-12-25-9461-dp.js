// https://www.acmicpc.net/problem/9461
// 파도반 수열
//
// P(1)=P(2)=P(3)=1, P(n)=P(n-2)+P(n-3) 점화식을 따르는 수열.
// N이 최대 100이므로 BigInt 없이 처리 가능하다.

function solve(lines) {
  const t = parseInt(lines[0].trim(), 10);
  const maxN = 101;
  const dp = new Array(maxN).fill(0);
  dp[1] = dp[2] = dp[3] = 1;
  for (let i = 4; i < maxN; i++) dp[i] = dp[i - 2] + dp[i - 3];
  const result = [];
  for (let i = 1; i <= t; i++) result.push(dp[parseInt(lines[i].trim(), 10)]);
  return result.join('\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}