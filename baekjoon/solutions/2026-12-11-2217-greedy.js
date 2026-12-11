// https://www.acmicpc.net/problem/2217
// 로프
//
// K개의 로프를 동시에 사용할 때 들 수 있는 최대 중량을 구하는 문제.
// 내림차순 정렬 후 i번째 로프까지 사용할 때 = rope[i] * (i+1)의 최댓값이다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const ropes = [];
  for(let i=1;i<=n;i++) ropes.push(parseInt(lines[i].trim(),10));
  ropes.sort((a,b)=>b-a);
  let ans=0;
  for(let i=0;i<n;i++) ans=Math.max(ans,ropes[i]*(i+1));
  return String(ans);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}