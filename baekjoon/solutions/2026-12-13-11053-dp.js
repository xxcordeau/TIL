// https://www.acmicpc.net/problem/11053
// 가장 긴 증가하는 부분 수열
//
// LIS(Longest Increasing Subsequence) 기본 문제.
// dp[i] = arr[i]로 끝나는 LIS의 최대 길이.
// 이전 모든 j < i에 대해 arr[j] < arr[i]이면 dp[i] = max(dp[i], dp[j]+1).

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = lines[1].trim().split(' ').map(Number);
  const dp = new Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (arr[j] < arr[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
    }
  }
  return String(Math.max(...dp));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}