// https://www.acmicpc.net/problem/1197
// 최소 스패닝 트리
//
// 그래프에서 최소 비용으로 모든 노드를 연결하는 MST를 구하는 문제.
// 크루스칼 알고리즘: 간선을 비용 오름차순으로 정렬 후 유니온-파인드로 사이클 여부 체크.

function solve(lines) {
  const [v, e] = lines[0].trim().split(' ').map(Number);
  const edges = [];
  for (let i = 1; i <= e; i++) {
    edges.push(lines[i].trim().split(' ').map(Number));
  }
  edges.sort((a, b) => a[2] - b[2]);

  const parent = Array.from({ length: v + 1 }, (_, i) => i);
  function find(x) { return parent[x] === x ? x : (parent[x] = find(parent[x])); }
  function union(a, b) {
    const ra = find(a), rb = find(b);
    if (ra === rb) return false;
    parent[ra] = rb;
    return true;
  }

  let total = 0;
  for (const [a, b, c] of edges) {
    if (union(a, b)) total += c;
  }
  return String(total);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}
