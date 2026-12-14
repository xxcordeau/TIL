// https://www.acmicpc.net/problem/2606
// 바이러스
//
// 1번 컴퓨터에서 연결된 모든 컴퓨터의 수를 구하는 문제.
// BFS 또는 DFS로 1번 노드에서 도달 가능한 노드 수 - 1을 반환한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const edges = parseInt(lines[1].trim(), 10);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < edges; i++) {
    const [a, b] = lines[2 + i].trim().split(' ').map(Number);
    adj[a].push(b);
    adj[b].push(a);
  }
  const visited = new Array(n + 1).fill(false);
  const queue = [1];
  visited[1] = true;
  let count = 0;
  while (queue.length) {
    const cur = queue.shift();
    for (const next of adj[cur]) {
      if (!visited[next]) {
        visited[next] = true;
        count++;
        queue.push(next);
      }
    }
  }
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}