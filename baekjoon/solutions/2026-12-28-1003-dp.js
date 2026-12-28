// https://www.acmicpc.net/problem/1003
// 피보나치 함수
//
// fibonacci(n) 호출 시 0과 1이 각각 몇 번 출력되는지 세는 문제.
// cnt0[n] = cnt0[n-1] + cnt0[n-2], cnt1[n] = cnt1[n-1] + cnt1[n-2]
// 초기값: cnt0[0]=1,cnt1[0]=0 / cnt0[1]=0,cnt1[1]=1

function solve(lines) {
  const t = parseInt(lines[0].trim(), 10);
  const MAX = 41;
  const c0 = new Array(MAX).fill(0), c1 = new Array(MAX).fill(0);
  c0[0] = 1; c1[0] = 0; c0[1] = 0; c1[1] = 1;
  for (let i = 2; i < MAX; i++) { c0[i] = c0[i-1]+c0[i-2]; c1[i] = c1[i-1]+c1[i-2]; }
  const result = [];
  for (let i = 1; i <= t; i++) {
    const n = parseInt(lines[i].trim(), 10);
    result.push(c0[n] + ' ' + c1[n]);
  }
  return result.join('\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}