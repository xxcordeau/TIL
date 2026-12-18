// https://www.acmicpc.net/problem/1300
// K번째 수
//
// N×N 배열 B[i][j] = i*j에서 K번째 수를 이분탐색으로 구한다.
// mid보다 작거나 같은 수의 개수 = sum of min(mid/i, N) for i=1..N.
// count(mid) >= K인 최솟값을 이분탐색으로 찾는다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const k = parseInt(lines[1].trim(), 10);
  let lo = 1, hi = k;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let cnt = 0;
    for (let i = 1; i <= n; i++) cnt += Math.min(Math.floor(mid / i), n);
    if (cnt >= k) hi = mid;
    else lo = mid + 1;
  }
  return String(lo);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}