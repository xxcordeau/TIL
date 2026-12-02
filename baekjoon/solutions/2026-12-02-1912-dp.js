// https://www.acmicpc.net/problem/1912
// 연속합
//
// 연속된 수들의 합이 최대가 되는 부분 배열을 찾는 문제.
// 카데인 알고리즘(Kadane's algorithm): dp[i] = max(arr[i], dp[i-1]+arr[i])
// 이전까지 최대 연속합에 현재 값을 더한 것과 현재 값 단독을 비교해 더 큰 쪽 선택.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = lines[1].trim().split(' ').map(Number);
  let maxSum = arr[0], cur = arr[0];
  for (let i = 1; i < n; i++) {
    cur = Math.max(arr[i], cur + arr[i]);
    maxSum = Math.max(maxSum, cur);
  }
  return String(maxSum);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}
