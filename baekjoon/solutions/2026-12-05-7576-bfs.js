// https://www.acmicpc.net/problem/7576
// 토마토
//
// 익은 토마토에서 BFS로 퍼져나갈 때 모두 익는 최소 일수를 구하는 문제.
// 모든 익은 토마토를 큐에 넣고 시작한다.

function solve(lines) {
  const [m, n] = lines[0].trim().split(' ').map(Number);
  const box = [];
  const queue = [];
  for (let i = 1; i <= n; i++) {
    const row = lines[i].trim().split(' ').map(Number);
    for (let j = 0; j < m; j++) {
      if (row[j] === 1) queue.push([i-1, j]);
    }
    box.push(row);
  }
  let days = 0;
  while (queue.length) {
    const [r, c] = queue.shift();
    for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      const nr=r+dr, nc=c+dc;
      if (nr>=0&&nr<n&&nc>=0&&nc<m&&box[nr][nc]===0) {
        box[nr][nc]=box[r][c]+1; days=Math.max(days,box[nr][nc]-1); queue.push([nr,nc]);
      }
    }
  }
  for (const row of box) if (row.includes(0)) return '-1';
  return String(days);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}