// https://www.acmicpc.net/problem/1260
// DFS와 BFS
//
// 그래프를 DFS와 BFS로 탐색한 순서를 출력하는 문제.
// 같은 깊이면 번호 작은 것 먼저 방문한다.

function solve(lines) {
  const [n, m, start] = lines[0].trim().split(' ').map(Number);
  const adj = Array.from({length: n+1}, () => []);
  for (let i = 1; i <= m; i++) {
    const [u, v] = lines[i].trim().split(' ').map(Number);
    adj[u].push(v); adj[v].push(u);
  }
  for (let i = 1; i <= n; i++) adj[i].sort((a,b)=>a-b);

  const dfsResult = [];
  const dfsVisited = new Array(n+1).fill(false);
  const dfs = (v) => { dfsVisited[v]=true; dfsResult.push(v); for (const nb of adj[v]) if(!dfsVisited[nb]) dfs(nb); };
  dfs(start);

  const bfsResult = [];
  const bfsVisited = new Array(n+1).fill(false);
  bfsVisited[start]=true;
  const queue=[start];
  while(queue.length){const v=queue.shift();bfsResult.push(v);for(const nb of adj[v])if(!bfsVisited[nb]){bfsVisited[nb]=true;queue.push(nb);}}

  return dfsResult.join(' ')+'\n'+bfsResult.join(' ');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}