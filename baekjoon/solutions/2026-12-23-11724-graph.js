// https://www.acmicpc.net/problem/11724
// 연결 요소의 개수
//
// 무방향 그래프에서 연결 요소(connected component)의 수를 구한다.
// 방문하지 않은 노드에서 BFS를 시작할 때마다 카운터를 증가시킨다.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 1; i <= m; i++) {
    const [a, b] = lines[i].trim().split(' ').map(Number);
    adj[a].push(b);
    adj[b].push(a);
  }
  const visited = new Array(n + 1).fill(false);
  let count = 0;
  for (let i = 1; i <= n; i++) {
    if (!visited[i]) {
      count++;
      const q = [i];
      visited[i] = true;
      let qi = 0;
      while (qi < q.length) {
        const cur = q[qi++];
        for (const next of adj[cur]) {
          if (!visited[next]) { visited[next] = true; q.push(next); }
        }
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