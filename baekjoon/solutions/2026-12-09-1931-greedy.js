// https://www.acmicpc.net/problem/1931
// 회의실배정
//
// 한 개의 회의실에 최대한 많은 회의를 배정하는 문제.
// 종료 시간이 빠른 순서로 정렬하고, 같으면 시작이 빠른 순으로 정렬 후
// 현재 종료 시간 이후에 시작하는 회의만 선택한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const meetings = [];
  for(let i=1;i<=n;i++){
    const[s,e]=lines[i].trim().split(' ').map(Number);
    meetings.push([s,e]);
  }
  meetings.sort((a,b)=>a[1]!==b[1]?a[1]-b[1]:a[0]-b[0]);
  let count=0, end=0;
  for(const[s,e] of meetings){
    if(s>=end){count++;end=e;}
  }
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}