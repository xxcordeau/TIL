// https://www.acmicpc.net/problem/11399
// ATM
//
// 각 사람이 돈을 인출하는 시간의 합을 최소화하는 문제.
// 처리 시간이 짧은 사람부터 줄을 세우면 된다.
// 정렬 후 누적합을 구한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const times = lines[1].trim().split(' ').map(Number).sort((a,b)=>a-b);
  let total=0, running=0;
  for(const t of times){running+=t;total+=running;}
  return String(total);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}