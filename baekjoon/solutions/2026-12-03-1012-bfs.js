// https://www.acmicpc.net/problem/1012
// 유기농 배추
//
// 배추 밭에서 연결된 배추 그룹 수 = 필요한 지렁이 수.
// BFS로 연결 요소 개수를 센다.

function solve(lines) {
  let idx = 0;
  const t = parseInt(lines[idx++].trim(), 10);
  const result = [];
  for (let tc = 0; tc < t; tc++) {
    const [m, n, k] = lines[idx++].trim().split(' ').map(Number);
    const field = Array.from({length: n}, () => new Array(m).fill(0));
    for (let i = 0; i < k; i++) {
      const [x, y] = lines[idx++].trim().split(' ').map(Number);
      field[y][x] = 1;
    }
    let count = 0;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < m; c++) {
        if (field[r][c]) {
          count++;
          const queue = [[r, c]];
          field[r][c] = 0;
          while (queue.length) {
            const [cr, cc] = queue.shift();
            for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
              const nr = cr+dr, nc = cc+dc;
              if (nr>=0&&nr<n&&nc>=0&&nc<m&&field[nr][nc]) {
                field[nr][nc]=0; queue.push([nr,nc]);
              }
            }
          }
        }
      }
    }
    result.push(count);
  }
  return result.join('\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}