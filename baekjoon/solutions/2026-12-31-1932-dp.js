// https://www.acmicpc.net/problem/1932
// 정수 삼각형
//
// 삼각형 꼭대기에서 바닥까지 경로의 합이 최대인 경로를 구한다.
// dp[i][j] = 위치 (i,j)까지 최대 합. 위에서 올 수 있는 경우를 모두 고려.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const dp = [];
  for (let i = 0; i < n; i++) dp.push(lines[i + 1].trim().split(' ').map(Number));
  for (let i = 1; i < n; i++) {
    for (let j = 0; j <= i; j++) {
      const left = j > 0 ? dp[i-1][j-1] : -Infinity;
      const right = j < i ? dp[i-1][j] : -Infinity;
      dp[i][j] += Math.max(left, right);
    }
  }
  return String(Math.max(...dp[n-1]));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}