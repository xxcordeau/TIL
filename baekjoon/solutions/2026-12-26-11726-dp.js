// https://www.acmicpc.net/problem/11726
// 2×n 타일링
//
// 2×n 직사각형을 1×2, 2×1 타일로 채우는 방법의 수.
// dp[n] = dp[n-1] + dp[n-2] (피보나치 형태).
// 답을 10007로 나눈 나머지를 출력한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const dp = new Array(n + 1).fill(0);
  dp[1] = 1;
  if (n >= 2) dp[2] = 2;
  for (let i = 3; i <= n; i++) dp[i] = (dp[i - 1] + dp[i - 2]) % 10007;
  return String(dp[n]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}