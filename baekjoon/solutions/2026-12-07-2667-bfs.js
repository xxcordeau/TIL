// https://www.acmicpc.net/problem/2667
// 단지번호붙이기
//
// 연결된 집 그룹(단지)의 수와 각 단지의 집 수를 구하는 문제.
// BFS로 연결 요소를 찾고 크기를 센다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const map = [];
  for (let i = 1; i <= n; i++) map.push(lines[i].trim().split('').map(Number));
  const sizes = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (map[r][c]) {
        let size = 0;
        const queue = [[r,c]]; map[r][c]=0;
        while(queue.length){
          const[cr,cc]=queue.shift(); size++;
          for(const[dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]]){
            const nr=cr+dr,nc=cc+dc;
            if(nr>=0&&nr<n&&nc>=0&&nc<n&&map[nr][nc]){map[nr][nc]=0;queue.push([nr,nc]);}
          }
        }
        sizes.push(size);
      }
    }
  }
  sizes.sort((a,b)=>a-b);
  return sizes.length+'\n'+sizes.join('\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}