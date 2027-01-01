// https://www.acmicpc.net/problem/11048
// 이동하기
//
// N×M 격자에서 (1,1)에서 (N,M)까지 이동하며 얻을 수 있는 최대 사탕 수.
// 오른쪽, 아래, 오른쪽아래 대각선으로만 이동 가능.
// dp[i][j] = max(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + candy[i][j]

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const dp = [];
  for (let i = 0; i < n; i++) dp.push(lines[i + 1].trim().split(' ').map(Number));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (i === 0 && j === 0) continue;
      const up = i > 0 ? dp[i-1][j] : 0;
      const left = j > 0 ? dp[i][j-1] : 0;
      const diag = i > 0 && j > 0 ? dp[i-1][j-1] : 0;
      dp[i][j] += Math.max(up, left, diag);
    }
  }
  return String(dp[n-1][m-1]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}