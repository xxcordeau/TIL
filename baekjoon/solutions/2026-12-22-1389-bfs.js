// https://www.acmicpc.net/problem/1389
// 케빈 베이컨의 6단계 법칙
//
// 모든 사람 쌍 간의 최단 경로 합이 가장 작은 사람을 구한다.
// 각 사람에서 BFS를 수행하여 케빈 베이컨 수를 계산한다.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 1; i <= m; i++) {
    const [a, b] = lines[i].trim().split(' ').map(Number);
    adj[a].push(b);
    adj[b].push(a);
  }
  let minSum = Infinity, ans = 1;
  for (let start = 1; start <= n; start++) {
    const dist = new Array(n + 1).fill(-1);
    dist[start] = 0;
    const q = [start];
    let qi = 0;
    while (qi < q.length) {
      const cur = q[qi++];
      for (const next of adj[cur]) {
        if (dist[next] === -1) { dist[next] = dist[cur] + 1; q.push(next); }
      }
    }
    const sum = dist.slice(1).reduce((a, b) => a + b, 0);
    if (sum < minSum) { minSum = sum; ans = start; }
  }
  return String(ans);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}