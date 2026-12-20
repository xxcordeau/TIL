// https://www.acmicpc.net/problem/1764
// 듣보잡
//
// 듣도 못한 사람 목록과 보도 못한 사람 목록의 교집합을 구한다.
// Set에 첫 번째 목록을 저장하고, 두 번째 목록을 순회하며 교집합을 찾는다.
// 결과는 사전순으로 정렬하여 출력한다.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const setA = new Set();
  for (let i = 1; i <= n; i++) setA.add(lines[i].trim());
  const result = [];
  for (let i = n + 1; i <= n + m; i++) {
    const name = lines[i].trim();
    if (setA.has(name)) result.push(name);
  }
  result.sort();
  return result.length + '\n' + result.join('\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}