// https://www.acmicpc.net/problem/1697
// 숨바꼭질
//
// 수빈이 위치 N에서 동생 위치 K까지 최소 이동 횟수를 구한다.
// 이동: x-1, x+1, 2*x — BFS로 최단 경로를 탐색한다.
// 범위는 0~100000이므로 visited 배열로 방문 체크.

function solve(lines) {
  const [n, k] = lines[0].trim().split(' ').map(Number);
  if (n === k) return '0';
  const MAX = 100001;
  const dist = new Array(MAX).fill(-1);
  dist[n] = 0;
  const queue = [n];
  while (queue.length) {
    const cur = queue.shift();
    for (const next of [cur - 1, cur + 1, cur * 2]) {
      if (next >= 0 && next < MAX && dist[next] === -1) {
        dist[next] = dist[cur] + 1;
        if (next === k) return String(dist[next]);
        queue.push(next);
      }
    }
  }
  return '-1';
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}