// https://www.acmicpc.net/problem/5052
// 전화번호 목록
//
// 전화번호부에서 어떤 번호가 다른 번호의 접두어인지 판별한다.
// 정렬 후 인접한 두 번호만 비교하면 된다: 정렬 시 접두어 관계이면 반드시 인접.

function solve(lines) {
  let idx = 0;
  const t = parseInt(lines[idx++].trim(), 10);
  const results = [];
  for (let i = 0; i < t; i++) {
    const n = parseInt(lines[idx++].trim(), 10);
    const nums = [];
    for (let j = 0; j < n; j++) nums.push(lines[idx++].trim());
    nums.sort();
    let ok = true;
    for (let j = 0; j < n - 1; j++) {
      if (nums[j + 1].startsWith(nums[j])) { ok = false; break; }
    }
    results.push(ok ? 'YES' : 'NO');
  }
  return results.join('\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}