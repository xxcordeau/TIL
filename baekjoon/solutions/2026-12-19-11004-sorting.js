// https://www.acmicpc.net/problem/11004
// K번째 수
//
// N개의 수를 정렬하고 K번째 수를 출력하는 문제.
// 자바스크립트 기본 정렬은 문자열 기반이므로 비교 함수 명시 필수.

function solve(lines) {
  const [n, k] = lines[0].trim().split(' ').map(Number);
  const arr = lines[1].trim().split(' ').map(Number);
  arr.sort((a, b) => a - b);
  return String(arr[k - 1]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}