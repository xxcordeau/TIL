// https://www.acmicpc.net/problem/2178
// 미로 탐색
//
// (1,1)에서 (N,M)까지 최단 경로의 칸 수를 구하는 문제.
// BFS로 최단 거리를 구한다.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const maze = [];
  for (let i = 1; i <= n; i++) maze.push(lines[i].trim().split('').map(Number));
  const dist = Array.from({length: n}, () => new Array(m).fill(-1));
  dist[0][0] = 1;
  const queue = [[0, 0]];
  while (queue.length) {
    const [r, c] = queue.shift();
    for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      const nr = r+dr, nc = c+dc;
      if (nr>=0&&nr<n&&nc>=0&&nc<m&&maze[nr][nc]&&dist[nr][nc]===-1) {
        dist[nr][nc] = dist[r][c]+1;
        queue.push([nr,nc]);
      }
    }
  }
  return String(dist[n-1][m-1]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}