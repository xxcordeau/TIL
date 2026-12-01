const fs = require('fs');
const path = require('path');

// 앞으로 풀 문제 목록 (번호, 제목, 태그, 풀이 코드)
const problems = [
  {
    num: 2609,
    title: '최대공약수와 최소공배수',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/2609
// 최대공약수와 최소공배수
//
// 유클리드 호제법으로 GCD를 구하고, LCM은 a*b/GCD로 계산한다.
// 재귀로 간단하게 구현할 수 있다.

function solve(lines) {
  const [a, b] = lines[0].trim().split(' ').map(Number);
  const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
  const g = gcd(a, b);
  return \`\${g}\\n\${a * b / g}\`;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1978,
    title: '소수 찾기',
    tag: 'number-theory',
    code: `// https://www.acmicpc.net/problem/1978
// 소수 찾기
//
// 주어진 수들 중 소수의 개수를 세는 문제.
// 각 수에 대해 2부터 sqrt(n)까지 나눠보면서 소수 판별한다.
// N이 최대 100이라 단순 판별로도 충분히 빠르다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const nums = lines[1].trim().split(' ').map(Number);

  const isPrime = (x) => {
    if (x < 2) return false;
    for (let i = 2; i * i <= x; i++) {
      if (x % i === 0) return false;
    }
    return true;
  };

  return nums.filter(isPrime).length;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1654,
    title: '랜선 자르기',
    tag: 'binary-search',
    code: `// https://www.acmicpc.net/problem/1654
// 랜선 자르기
//
// 이진 탐색으로 최대 길이를 찾는 문제.
// mid 길이로 잘랐을 때 N개 이상 나오면 더 길게, 아니면 더 짧게.
// BigInt 없이도 되는데 곱셈 시 오버플로우 주의.

function solve(lines) {
  const [K, N] = lines[0].trim().split(' ').map(Number);
  const cables = [];
  for (let i = 1; i <= K; i++) cables.push(parseInt(lines[i].trim(), 10));

  let lo = 1;
  let hi = Math.max(...cables);

  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    const count = cables.reduce((s, c) => s + Math.floor(c / mid), 0);
    if (count >= N) lo = mid;
    else hi = mid - 1;
  }

  return lo;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2110,
    title: '공유기 설치',
    tag: 'binary-search',
    code: `// https://www.acmicpc.net/problem/2110
// 공유기 설치
//
// 공유기 간 최소 거리의 최댓값을 이진 탐색으로 찾는다.
// mid 거리 이상 떨어지도록 공유기를 설치했을 때 C개 이상 설치 가능하면
// 더 큰 거리를 시도하고, 아니면 줄인다.

function solve(lines) {
  const [N, C] = lines[0].trim().split(' ').map(Number);
  const houses = [];
  for (let i = 1; i <= N; i++) houses.push(parseInt(lines[i].trim(), 10));
  houses.sort((a, b) => a - b);

  let lo = 1;
  let hi = houses[N - 1] - houses[0];

  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    let count = 1;
    let last = houses[0];
    for (let i = 1; i < N; i++) {
      if (houses[i] - last >= mid) {
        count++;
        last = houses[i];
      }
    }
    if (count >= C) lo = mid;
    else hi = mid - 1;
  }

  return lo;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1991,
    title: '트리 순회',
    tag: 'tree',
    code: `// https://www.acmicpc.net/problem/1991
// 트리 순회
//
// 전위/중위/후위 순회 결과를 출력하는 문제.
// 입력을 파싱해서 트리를 구성한 다음 각각 재귀로 순회하면 된다.
// '.' 은 자식이 없다는 뜻.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const tree = {};

  for (let i = 1; i <= n; i++) {
    const [node, left, right] = lines[i].trim().split(' ');
    tree[node] = { left: left === '.' ? null : left, right: right === '.' ? null : right };
  }

  const pre = [], mid = [], post = [];

  function traverse(node) {
    if (!node) return;
    pre.push(node);
    traverse(tree[node].left);
    mid.push(node);
    traverse(tree[node].right);
    post.push(node);
  }

  traverse('A');
  return \`\${pre.join('')}\\n\${mid.join('')}\\n\${post.join('')}\`;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11724,
    title: '연결 요소의 개수',
    tag: 'graph-traversal',
    code: `// https://www.acmicpc.net/problem/11724
// 연결 요소의 개수
//
// 방향 없는 그래프에서 연결된 덩어리가 몇 개인지 세는 문제.
// 방문 안 한 노드마다 BFS/DFS를 시작하면 그게 하나의 연결 요소다.

function solve(lines) {
  const [N, M] = lines[0].trim().split(' ').map(Number);
  const graph = Array.from({ length: N + 1 }, () => []);

  for (let i = 1; i <= M; i++) {
    const [u, v] = lines[i].trim().split(' ').map(Number);
    graph[u].push(v);
    graph[v].push(u);
  }

  const visited = new Array(N + 1).fill(false);
  let count = 0;

  for (let i = 1; i <= N; i++) {
    if (!visited[i]) {
      count++;
      const queue = [i];
      visited[i] = true;
      while (queue.length > 0) {
        const cur = queue.shift();
        for (const next of graph[cur]) {
          if (!visited[next]) {
            visited[next] = true;
            queue.push(next);
          }
        }
      }
    }
  }

  return count;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1197,
    title: '최소 스패닝 트리',
    tag: 'mst',
    code: `// https://www.acmicpc.net/problem/1197
// 최소 스패닝 트리
//
// 크루스칼 알고리즘으로 MST를 구한다.
// 간선을 가중치 기준으로 정렬한 뒤, Union-Find로 사이클 없이 연결한다.

function solve(lines) {
  const [V, E] = lines[0].trim().split(' ').map(Number);
  const edges = [];
  for (let i = 1; i <= E; i++) {
    const [a, b, c] = lines[i].trim().split(' ').map(Number);
    edges.push([c, a, b]);
  }
  edges.sort((a, b) => a[0] - b[0]);

  const parent = Array.from({ length: V + 1 }, (_, i) => i);
  const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x]));
  const union = (x, y) => { parent[find(x)] = find(y); };

  let total = 0;
  for (const [w, a, b] of edges) {
    if (find(a) !== find(b)) {
      union(a, b);
      total += w;
    }
  }

  return total;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1916,
    title: '최소비용 구하기',
    tag: 'dijkstra',
    code: `// https://www.acmicpc.net/problem/1916
// 최소비용 구하기
//
// 다익스트라 알고리즘으로 출발 도시에서 도착 도시까지의 최소 비용을 구한다.
// 우선순위 큐 대신 배열 기반으로 구현했다. N이 최대 1000이라 O(N^2)도 통과된다.

function solve(lines) {
  const N = parseInt(lines[0].trim(), 10);
  const M = parseInt(lines[1].trim(), 10);
  const graph = Array.from({ length: N + 1 }, () => []);

  for (let i = 2; i < 2 + M; i++) {
    const [u, v, w] = lines[i].trim().split(' ').map(Number);
    graph[u].push([v, w]);
  }

  const [start, end] = lines[2 + M].trim().split(' ').map(Number);
  const INF = Infinity;
  const dist = new Array(N + 1).fill(INF);
  const visited = new Array(N + 1).fill(false);
  dist[start] = 0;

  for (let i = 0; i < N; i++) {
    let u = -1;
    for (let j = 1; j <= N; j++) {
      if (!visited[j] && (u === -1 || dist[j] < dist[u])) u = j;
    }
    if (u === -1 || dist[u] === INF) break;
    visited[u] = true;
    for (const [v, w] of graph[u]) {
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
  }

  return dist[end];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11404,
    title: '플로이드',
    tag: 'floyd-warshall',
    code: `// https://www.acmicpc.net/problem/11404
// 플로이드
//
// 모든 도시 쌍 간의 최솟값을 플로이드-워셜로 구한다.
// 3중 루프로 경유지 k를 거치는 경우를 전부 확인한다.
// 같은 출발/도착 도시 간 비용은 0으로 처리.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const m = parseInt(lines[1].trim(), 10);
  const INF = 1e9;
  const dist = Array.from({ length: n + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (__, j) => (i === j ? 0 : INF))
  );

  for (let i = 2; i < 2 + m; i++) {
    const [a, b, c] = lines[i].trim().split(' ').map(Number);
    dist[a][b] = Math.min(dist[a][b], c);
  }

  for (let k = 1; k <= n; k++)
    for (let i = 1; i <= n; i++)
      for (let j = 1; j <= n; j++)
        dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);

  const result = [];
  for (let i = 1; i <= n; i++) {
    result.push(dist[i].slice(1).map(v => v === INF ? 0 : v).join(' '));
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1715,
    title: '카드 정렬하기',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/1715
// 카드 정렬하기
//
// 매번 가장 작은 두 묶음을 합치면 최솟값이 된다. 허프만 코딩과 같은 원리.
// 최소 힙으로 구현하면 효율적이다. JS 내장 힙이 없어서 직접 구현.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const heap = [];

  const push = (v) => {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (heap[p] > heap[i]) { [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; }
      else break;
    }
  };
  const pop = () => {
    if (heap.length === 1) return heap.pop();
    const top = heap[0];
    heap[0] = heap.pop();
    let i = 0;
    while (true) {
      let s = i, l = 2*i+1, r = 2*i+2;
      if (l < heap.length && heap[l] < heap[s]) s = l;
      if (r < heap.length && heap[r] < heap[s]) s = r;
      if (s === i) break;
      [heap[i], heap[s]] = [heap[s], heap[i]]; i = s;
    }
    return top;
  };

  for (let i = 1; i <= n; i++) push(parseInt(lines[i].trim(), 10));

  let total = 0;
  while (heap.length > 1) {
    const a = pop(), b = pop();
    total += a + b;
    push(a + b);
  }

  return total;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1780,
    title: '종이의 개수',
    tag: 'divide-conquer',
    code: `// https://www.acmicpc.net/problem/1780
// 종이의 개수
//
// 분할정복 문제. 현재 범위가 전부 같은 숫자면 그 숫자 카운트를 올리고,
// 아니면 9등분해서 재귀적으로 확인한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const paper = [];
  for (let i = 1; i <= n; i++) {
    paper.push(lines[i].trim().split(/\\s+/).map(Number));
  }

  const cnt = { '-1': 0, '0': 0, '1': 0 };

  function check(r, c, size) {
    const val = paper[r][c];
    let uniform = true;
    outer: for (let i = r; i < r + size; i++) {
      for (let j = c; j < c + size; j++) {
        if (paper[i][j] !== val) { uniform = false; break outer; }
      }
    }
    if (uniform) { cnt[String(val)]++; return; }
    const s = size / 3;
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        check(r + i * s, c + j * s, s);
  }

  check(0, 0, n);
  return \`\${cnt['-1']}\\n\${cnt['0']}\\n\${cnt['1']}\`;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 9095,
    title: '1, 2, 3 더하기',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/9095
// 1, 2, 3 더하기
//
// n을 1, 2, 3의 합으로 나타내는 경우의 수를 구하는 DP 문제.
// dp[n] = dp[n-1] + dp[n-2] + dp[n-3] 점화식이 성립한다.
// 초기값: dp[1]=1, dp[2]=2, dp[3]=4

function solve(lines) {
  const T = parseInt(lines[0].trim(), 10);
  const dp = [0, 1, 2, 4];
  for (let i = 4; i <= 10; i++) dp[i] = dp[i-1] + dp[i-2] + dp[i-3];

  const result = [];
  for (let t = 1; t <= T; t++) {
    result.push(dp[parseInt(lines[t].trim(), 10)]);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2156,
    title: '포도주 시식',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/2156
// 포도주 시식
//
// 연속 3잔을 마실 수 없다는 조건이 있는 DP 문제.
// dp[i] = i번째 잔까지 마실 수 있는 최대량.
// dp[i] = max(dp[i-1], dp[i-2]+wine[i], dp[i-3]+wine[i-1]+wine[i])

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const wine = [0];
  for (let i = 1; i <= n; i++) wine.push(parseInt(lines[i].trim(), 10));

  if (n === 1) return wine[1];
  if (n === 2) return wine[1] + wine[2];

  const dp = new Array(n + 1).fill(0);
  dp[1] = wine[1];
  dp[2] = wine[1] + wine[2];
  for (let i = 3; i <= n; i++) {
    dp[i] = Math.max(dp[i-1], dp[i-2] + wine[i], dp[i-3] + wine[i-1] + wine[i]);
  }
  return dp[n];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 12865,
    title: '평범한 배낭',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/12865
// 평범한 배낭
//
// 0-1 냅색 DP 문제. dp[j]를 무게 j 이하로 담을 수 있는 최대 가치로 정의한다.
// 아이템을 하나씩 보면서 역순으로 갱신하면 같은 아이템을 두 번 쓰는 걸 방지할 수 있다.

function solve(lines) {
  const [N, K] = lines[0].trim().split(' ').map(Number);
  const items = [];
  for (let i = 1; i <= N; i++) {
    const [w, v] = lines[i].trim().split(' ').map(Number);
    items.push([w, v]);
  }

  const dp = new Array(K + 1).fill(0);
  for (const [w, v] of items) {
    for (let j = K; j >= w; j--) {
      dp[j] = Math.max(dp[j], dp[j - w] + v);
    }
  }

  return dp[K];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1965,
    title: '상자넣기',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1965
// 상자넣기
//
// 가장 긴 증가하는 부분 수열(LIS) 문제와 동일하다.
// dp[i]를 i번째 상자로 끝나는 최장 수열 길이로 정의하고
// 앞에서부터 확인하면서 더 작은 상자가 있으면 갱신한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const boxes = lines[1].trim().split(' ').map(Number);
  const dp = new Array(n).fill(1);

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (boxes[j] < boxes[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
    }
  }

  return Math.max(...dp);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2504,
    title: '괄호의 값',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/2504
// 괄호의 값
//
// 스택으로 괄호 값을 계산하는 문제.
// ( 는 현재 값에 2를 곱하고, [ 는 3을 곱한다.
// ) 나 ] 가 나오면 대응되는 여는 괄호까지 합산하고 나누거나 더한다.

function solve(lines) {
  const s = lines[0].trim();
  const stack = [];
  let cur = 0;
  let result = 0;

  for (const ch of s) {
    if (ch === '(') {
      stack.push(cur);
      cur = 0;
    } else if (ch === '[') {
      stack.push(cur);
      cur = 0;
    } else if (ch === ')') {
      if (stack.length === 0) return 0;
      const prev = stack.pop();
      cur = prev + (cur === 0 ? 2 : cur * 2);
    } else if (ch === ']') {
      if (stack.length === 0) return 0;
      const prev = stack.pop();
      cur = prev + (cur === 0 ? 3 : cur * 3);
    }
  }

  return stack.length === 0 ? cur : 0;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1874,
    title: '스택 수열',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/1874
// 스택 수열
//
// 1부터 n까지 순서대로 push하면서 목표 수열을 만들 수 있는지 확인한다.
// 스택 top이 목표값과 같으면 pop(-)하고, 아직 안 넣은 수가 있으면 push(+)한다.
// 불가능한 경우 NO 출력.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const seq = [];
  for (let i = 1; i <= n; i++) seq.push(parseInt(lines[i].trim(), 10));

  const stack = [];
  const ops = [];
  let next = 1;
  let possible = true;

  for (const target of seq) {
    while (next <= target) {
      stack.push(next++);
      ops.push('+');
    }
    if (stack[stack.length - 1] === target) {
      stack.pop();
      ops.push('-');
    } else {
      possible = false;
      break;
    }
  }

  return possible ? ops.join('\\n') : 'NO';
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2164,
    title: '카드2',
    tag: 'queue',
    code: `// https://www.acmicpc.net/problem/2164
// 카드2
//
// 맨 위 카드를 버리고, 다음 카드를 맨 아래로 보내는 과정을 반복한다.
// 큐로 시뮬레이션하면 된다. 카드가 1장 남을 때까지 반복.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const queue = [];
  for (let i = 1; i <= n; i++) queue.push(i);

  while (queue.length > 1) {
    queue.shift();
    queue.push(queue.shift());
  }

  return queue[0];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11650,
    title: '좌표 정렬하기',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/11650
// 좌표 정렬하기
//
// x 좌표 기준으로 정렬하고, x가 같으면 y 기준으로 정렬한다.
// JS sort 기본 동작이 문자열 비교라서 비교 함수를 꼭 넣어야 한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const points = [];
  for (let i = 1; i <= n; i++) {
    const [x, y] = lines[i].trim().split(' ').map(Number);
    points.push([x, y]);
  }

  points.sort((a, b) => a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]);
  return points.map(([x, y]) => \`\${x} \${y}\`).join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 10989,
    title: '수 정렬하기 3',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/10989
// 수 정렬하기 3
//
// 수가 최대 10000이라서 카운팅 정렬이 적합하다.
// 각 숫자의 빈도를 세고, 1부터 10000까지 순서대로 빈도만큼 출력.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const cnt = new Array(10001).fill(0);

  for (let i = 1; i <= n; i++) {
    cnt[parseInt(lines[i].trim(), 10)]++;
  }

  const result = [];
  for (let i = 1; i <= 10000; i++) {
    for (let j = 0; j < cnt[i]; j++) result.push(i);
  }

  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2075,
    title: 'N번째 큰 수',
    tag: 'heap',
    code: `// https://www.acmicpc.net/problem/2075
// N번째 큰 수
//
// N*N 행렬에서 N번째로 큰 수를 찾는 문제.
// 크기 N의 최소 힙을 유지하면서 모든 원소를 보면 힙에는 상위 N개가 남는다.
// 힙의 루트가 N번째로 큰 수.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const heap = [];

  const push = (v) => {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (heap[p] > heap[i]) { [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; }
      else break;
    }
  };
  const pop = () => {
    if (heap.length === 1) return heap.pop();
    const top = heap[0];
    heap[0] = heap.pop();
    let i = 0;
    while (true) {
      let s = i, l = 2*i+1, r = 2*i+2;
      if (l < heap.length && heap[l] < heap[s]) s = l;
      if (r < heap.length && heap[r] < heap[s]) s = r;
      if (s === i) break;
      [heap[i], heap[s]] = [heap[s], heap[i]]; i = s;
    }
    return top;
  };

  for (let i = 1; i <= n; i++) {
    const row = lines[i].trim().split(' ').map(Number);
    for (const v of row) {
      push(v);
      if (heap.length > n) pop();
    }
  }

  return heap[0];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  // --- 2026-10-11 이후 추가 문제 ---
  {
    num: 11727,
    title: '2×n 타일링 2',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/11727
// 2×n 타일링 2
//
// 1×2, 2×1, 2×2 타일로 2×n을 채우는 경우의 수.
// dp[n] = dp[n-1] + 2*dp[n-2] 점화식이 성립한다.
// 10007로 나눈 나머지를 출력해야 한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  if (n === 1) return 1;
  const dp = new Array(n + 1).fill(0);
  dp[1] = 1; dp[2] = 3;
  for (let i = 3; i <= n; i++) dp[i] = (dp[i-1] + 2 * dp[i-2]) % 10007;
  return dp[n];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1003,
    title: '피보나치 함수',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1003
// 피보나치 함수
//
// fibonacci(n) 호출 시 0과 1이 각각 몇 번 출력되는지 구하는 문제.
// dp로 각 n에서의 (0 출력 횟수, 1 출력 횟수)를 미리 계산해두면 된다.

function solve(lines) {
  const T = parseInt(lines[0].trim(), 10);
  const dp = [[1,0],[0,1]];
  for (let i = 2; i <= 40; i++) dp[i] = [dp[i-1][0]+dp[i-2][0], dp[i-1][1]+dp[i-2][1]];
  const result = [];
  for (let t = 1; t <= T; t++) {
    const n = parseInt(lines[t].trim(), 10);
    result.push(dp[n][0] + ' ' + dp[n][1]);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2193,
    title: '이친수',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/2193
// 이친수
//
// 0으로 시작하지 않고 11이 연속으로 나타나지 않는 N자리 수의 개수.
// dp[i][j]: i번째 자리가 j일 때의 경우의 수.
// dp[i][0] = dp[i-1][0] + dp[i-1][1], dp[i][1] = dp[i-1][0]

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const dp = Array.from({length: n+1}, () => [BigInt(0), BigInt(0)]);
  dp[1][1] = BigInt(1);
  for (let i = 2; i <= n; i++) {
    dp[i][0] = dp[i-1][0] + dp[i-1][1];
    dp[i][1] = dp[i-1][0];
  }
  return (dp[n][0] + dp[n][1]).toString();
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1699,
    title: '제곱수의 합',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1699
// 제곱수의 합
//
// N을 제곱수의 합으로 나타낼 때 항의 최솟값을 구하는 DP.
// dp[i] = min(dp[i - j*j] + 1) for j*j <= i

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j * j <= i; j++) {
      dp[i] = Math.min(dp[i], dp[i - j*j] + 1);
    }
  }
  return dp[n];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2747,
    title: '피보나치 수',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/2747
// 피보나치 수
//
// n번째 피보나치 수를 구하는 기본 DP 문제.
// 반복문으로 아래서부터 채워올라가면 된다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11052,
    title: '카드 구매하기',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/11052
// 카드 구매하기
//
// N개의 카드를 살 때 최대 금액을 구하는 냅색 DP.
// dp[i] = i개 카드를 살 때의 최댓값.
// dp[i] = max(dp[i-j] + P[j]) for j=1..i

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const P = [0, ...lines[1].trim().split(' ').map(Number)];
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
      dp[i] = Math.max(dp[i], dp[i-j] + P[j]);
    }
  }
  return dp[n];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2839,
    title: '설탕 배달',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/2839
// 설탕 배달
//
// 3kg, 5kg 봉지로 N kg을 만들 때 봉지 수 최솟값.
// 5kg을 최대한 많이 쓰면서 나머지를 3kg으로 채울 수 있는지 확인한다.

function solve(lines) {
  let n = parseInt(lines[0].trim(), 10);
  let count = 0;
  while (n >= 0) {
    if (n % 3 === 0) return count + n / 3;
    n -= 5;
    count++;
  }
  return -1;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 10844,
    title: '쉬운 계단 수',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/10844
// 쉬운 계단 수
//
// 인접한 자리의 차가 1인 N자리 수의 개수.
// dp[i][j]: i자리이고 끝이 j인 계단 수의 개수.
// dp[i][j] = dp[i-1][j-1] + dp[i-1][j+1]

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const MOD = BigInt(1000000000);
  const dp = Array.from({length: n+1}, () => new Array(10).fill(BigInt(0)));
  for (let j = 1; j <= 9; j++) dp[1][j] = BigInt(1);
  for (let i = 2; i <= n; i++) {
    for (let j = 0; j <= 9; j++) {
      if (j > 0) dp[i][j] = (dp[i][j] + dp[i-1][j-1]) % MOD;
      if (j < 9) dp[i][j] = (dp[i][j] + dp[i-1][j+1]) % MOD;
    }
  }
  let ans = BigInt(0);
  for (let j = 0; j <= 9; j++) ans = (ans + dp[n][j]) % MOD;
  return ans.toString();
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2133,
    title: '타일 채우기',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/2133
// 타일 채우기
//
// 3×N 크기를 1×2, 2×1 타일로 채우는 경우의 수.
// N이 홀수면 0. dp[i] = 3*dp[i-2] + 2*(dp[i-4]+...+dp[0])

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  if (n % 2 !== 0) return 0;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1; dp[2] = 3;
  for (let i = 4; i <= n; i += 2) {
    dp[i] = 3 * dp[i-2];
    for (let j = i - 4; j >= 0; j -= 2) dp[i] += 2 * dp[j];
  }
  return dp[n];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2156,
    title: '포도주 시식',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/2156
// 포도주 시식
//
// 연속 3잔을 마실 수 없는 조건의 DP.
// dp[i] = max(dp[i-1], dp[i-2]+wine[i], dp[i-3]+wine[i-1]+wine[i])

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const wine = [0];
  for (let i = 1; i <= n; i++) wine.push(parseInt(lines[i].trim(), 10));
  if (n === 1) return wine[1];
  if (n === 2) return wine[1] + wine[2];
  const dp = new Array(n + 1).fill(0);
  dp[1] = wine[1]; dp[2] = wine[1] + wine[2];
  for (let i = 3; i <= n; i++) {
    dp[i] = Math.max(dp[i-1], dp[i-2]+wine[i], dp[i-3]+wine[i-1]+wine[i]);
  }
  return dp[n];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 9184,
    title: '신나는 함수 실행',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/9184
// 신나는 함수 실행
//
// 재귀 함수 w(a,b,c)의 결과를 메모이제이션으로 빠르게 구하는 문제.
// 조건에 따라 분기하고 한 번 계산한 값은 캐시에 저장한다.

function solve(lines) {
  const cache = {};
  function w(a, b, c) {
    if (a <= 0 || b <= 0 || c <= 0) return 1;
    if (a > 20 || b > 20 || c > 20) return w(20, 20, 20);
    const key = \`\${a},\${b},\${c}\`;
    if (cache[key] !== undefined) return cache[key];
    let res;
    if (a < b && b < c) res = w(a,b,c-1) + w(a,b-1,c-1) - w(a,b-1,c);
    else res = w(a-1,b,c) + w(a-1,b-1,c) + w(a-1,b,c-1) - w(a-1,b-1,c-1);
    cache[key] = res;
    return res;
  }

  const result = [];
  let idx = 0;
  while (idx < lines.length) {
    const line = lines[idx++].trim();
    if (!line) continue;
    const [a, b, c] = line.split(' ').map(Number);
    if (a === -1 && b === -1 && c === -1) break;
    result.push(\`w(\${a}, \${b}, \${c}) = \${w(a,b,c)}\`);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1309,
    title: '동물원',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1309
// 동물원
//
// 2×N 우리에서 같은 행 또는 열에 인접하지 않게 사자를 배치하는 경우의 수.
// dp[i][0]: i행에 사자 없음, dp[i][1]: 왼쪽에 사자, dp[i][2]: 오른쪽에 사자

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const MOD = 9901;
  const dp = [[1,1,1]];
  for (let i = 1; i < n; i++) {
    const prev = dp[i-1];
    dp.push([
      (prev[0] + prev[1] + prev[2]) % MOD,
      (prev[0] + prev[2]) % MOD,
      (prev[0] + prev[1]) % MOD,
    ]);
  }
  return (dp[n-1][0] + dp[n-1][1] + dp[n-1][2]) % MOD;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2225,
    title: '합분해',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/2225
// 합분해
//
// 0~N 사이 정수 K개를 더해 N을 만드는 경우의 수.
// dp[k][n] = 합이 n이 되도록 k개를 고르는 경우의 수.
// dp[k][n] = sum(dp[k-1][0..n])

function solve(lines) {
  const [N, K] = lines[0].trim().split(' ').map(Number);
  const MOD = 1000000000;
  const dp = Array.from({length: K+1}, () => new Array(N+1).fill(0));
  for (let n = 0; n <= N; n++) dp[1][n] = 1;
  for (let k = 2; k <= K; k++) {
    let cumul = 0;
    for (let n = 0; n <= N; n++) {
      cumul = (cumul + dp[k-1][n]) % MOD;
      dp[k][n] = cumul;
    }
  }
  return dp[K][N];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1018,
    title: '체스판 다시 칠하기',
    tag: 'brute-force',
    code: `// https://www.acmicpc.net/problem/1018
// 체스판 다시 칠하기
//
// N×M 보드에서 8×8 체스판 패턴으로 잘랐을 때 다시 칠해야 하는 최솟값.
// 왼쪽 위가 W인 경우와 B인 경우를 둘 다 계산해서 최솟값을 취한다.

function solve(lines) {
  const [N, M] = lines[0].trim().split(' ').map(Number);
  const board = [];
  for (let i = 1; i <= N; i++) board.push(lines[i].trim());

  let minCost = Infinity;
  for (let r = 0; r <= N - 8; r++) {
    for (let c = 0; c <= M - 8; c++) {
      let costW = 0;
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
          const expected = (i + j) % 2 === 0 ? 'W' : 'B';
          if (board[r+i][c+j] !== expected) costW++;
        }
      }
      minCost = Math.min(minCost, costW, 64 - costW);
    }
  }
  return minCost;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1181,
    title: '단어 정렬',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/1181
// 단어 정렬
//
// 길이 짧은 순, 같으면 사전순으로 정렬하고 중복은 제거한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const words = new Set();
  for (let i = 1; i <= n; i++) words.add(lines[i].trim());
  return [...words]
    .sort((a, b) => a.length !== b.length ? a.length - b.length : a.localeCompare(b))
    .join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 10814,
    title: '나이순 정렬',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/10814
// 나이순 정렬
//
// 나이 오름차순, 같으면 가입 순서(입력 순서) 유지.
// JS의 sort는 stable sort라서 입력 순서 유지가 보장된다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const members = [];
  for (let i = 1; i <= n; i++) {
    const [age, name] = lines[i].trim().split(' ');
    members.push([parseInt(age, 10), name]);
  }
  members.sort((a, b) => a[0] - b[0]);
  return members.map(([age, name]) => \`\${age} \${name}\`).join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1427,
    title: '소트인사이드',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/1427
// 소트인사이드
//
// 숫자의 각 자리를 내림차순으로 정렬해서 출력한다.

function solve(lines) {
  return lines[0].trim().split('').sort((a, b) => b - a).join('');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2751,
    title: '수 정렬하기 2',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/2751
// 수 정렬하기 2
//
// N개의 수를 오름차순으로 정렬한다. N이 최대 1,000,000이라 O(N log N)이 필요하다.
// JS 내장 sort는 Timsort라서 충분히 빠르다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const nums = [];
  for (let i = 1; i <= n; i++) nums.push(parseInt(lines[i].trim(), 10));
  nums.sort((a, b) => a - b);
  return nums.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11651,
    title: '좌표 정렬하기 2',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/11651
// 좌표 정렬하기 2
//
// y 기준으로 정렬하고 y가 같으면 x 기준으로 정렬한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const points = [];
  for (let i = 1; i <= n; i++) {
    const [x, y] = lines[i].trim().split(' ').map(Number);
    points.push([x, y]);
  }
  points.sort((a, b) => a[1] !== b[1] ? a[1] - b[1] : a[0] - b[0]);
  return points.map(([x, y]) => \`\${x} \${y}\`).join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1966,
    title: '프린터 큐',
    tag: 'queue',
    code: `// https://www.acmicpc.net/problem/1966
// 프린터 큐
//
// 우선순위 큐 시뮬레이션 문제.
// 큐에서 꺼낸 문서보다 우선순위 높은 게 있으면 다시 뒤에 넣고,
// 없으면 출력하고 카운트를 올린다. 목표 문서가 출력될 때 카운트를 리턴.

function solve(lines) {
  const T = parseInt(lines[0].trim(), 10);
  const result = [];
  for (let t = 0; t < T; t++) {
    const [N, M] = lines[1 + t*2].trim().split(' ').map(Number);
    const priorities = lines[2 + t*2].trim().split(' ').map(Number);
    const queue = priorities.map((p, i) => [p, i]);
    let count = 0;
    while (true) {
      const [p, idx] = queue.shift();
      if (queue.some(([pp]) => pp > p)) {
        queue.push([p, idx]);
      } else {
        count++;
        if (idx === M) { result.push(count); break; }
      }
    }
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 10799,
    title: '쇠막대기',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/10799
// 쇠막대기
//
// 레이저가 만나는 막대기 수만큼 자른다.
// ( 는 막대 시작 or 레이저 시작, ) 는 레이저 완성 or 막대 끝.
// 앞이 ( 인 ) 은 레이저, 그 외는 막대 끝.

function solve(lines) {
  const s = lines[0].trim();
  const stack = [];
  let count = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      stack.push(i);
    } else {
      stack.pop();
      if (s[i-1] === '(') {
        count += stack.length;
      } else {
        count += 1;
      }
    }
  }
  return count;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 9012,
    title: '괄호',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/9012
// 괄호
//
// 주어진 괄호 문자열이 올바른지 판단한다.
// 스택으로 여는 괄호를 쌓고, 닫는 괄호가 나오면 pop한다.
// 최종적으로 스택이 비어있으면 YES, 아니면 NO.

function solve(lines) {
  const T = parseInt(lines[0].trim(), 10);
  const result = [];
  for (let t = 1; t <= T; t++) {
    const s = lines[t].trim();
    let stack = 0;
    let valid = true;
    for (const c of s) {
      if (c === '(') stack++;
      else {
        if (stack === 0) { valid = false; break; }
        stack--;
      }
    }
    result.push(valid && stack === 0 ? 'YES' : 'NO');
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1935,
    title: '후위 표기식2',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/1935
// 후위 표기식2
//
// 후위 표기식을 계산하는 문제. 숫자면 스택에 push, 연산자면 두 개 pop해서 계산 후 push.
// 피연산자는 A=1, B=2... 로 대응.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const expr = lines[1].trim();
  const vals = [];
  for (let i = 2; i < 2 + n; i++) vals.push(parseFloat(lines[i].trim()));

  const stack = [];
  for (const c of expr) {
    if (c >= 'A' && c <= 'Z') {
      stack.push(vals[c.charCodeAt(0) - 65]);
    } else {
      const b = stack.pop(), a = stack.pop();
      if (c === '+') stack.push(a + b);
      else if (c === '-') stack.push(a - b);
      else if (c === '*') stack.push(a * b);
      else if (c === '/') stack.push(a / b);
    }
  }
  return stack[0].toFixed(2);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1003,
    title: '피보나치 함수',
    tag: 'memoization',
    code: `// https://www.acmicpc.net/problem/1003
// 피보나치 함수 (메모이제이션 버전)
//
// fib(n) 호출 시 0과 1의 출력 횟수를 메모이제이션으로 구한다.

function solve(lines) {
  const T = parseInt(lines[0].trim(), 10);
  const memo = {0: [1,0], 1: [0,1]};
  function fib(n) {
    if (memo[n]) return memo[n];
    const [a0, a1] = fib(n-1), [b0, b1] = fib(n-2);
    memo[n] = [a0+b0, a1+b1];
    return memo[n];
  }
  const result = [];
  for (let t = 1; t <= T; t++) {
    const n = parseInt(lines[t].trim(), 10);
    result.push(fib(n).join(' '));
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1920,
    title: '수 찾기',
    tag: 'binary-search',
    code: `// https://www.acmicpc.net/problem/1920
// 수 찾기
//
// N개의 수에서 M개의 수가 있는지 이진 탐색으로 확인한다.
// Set으로 풀면 더 간단하지만, 이진 탐색 연습용으로 직접 구현.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const A = lines[1].trim().split(' ').map(Number).sort((a,b) => a-b);
  const m = parseInt(lines[2].trim(), 10);
  const queries = lines[3].trim().split(' ').map(Number);

  const bsearch = (arr, target) => {
    let lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] === target) return 1;
      if (arr[mid] < target) lo = mid + 1;
      else hi = mid - 1;
    }
    return 0;
  };

  return queries.map(q => bsearch(A, q)).join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2805,
    title: '나무 자르기',
    tag: 'binary-search',
    code: `// https://www.acmicpc.net/problem/2805
// 나무 자르기
//
// 절단기 높이 H를 이진 탐색으로 찾는다.
// H로 잘랐을 때 얻는 나무 합이 M 이상이면 H를 높이고, 아니면 낮춘다.

function solve(lines) {
  const [N, M] = lines[0].trim().split(' ').map(Number);
  const trees = lines[1].trim().split(' ').map(Number);
  let lo = 0, hi = Math.max(...trees);
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    const total = trees.reduce((s, t) => s + Math.max(0, t - mid), 0);
    if (total >= M) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2164,
    title: '카드2',
    tag: 'simulation',
    code: `// https://www.acmicpc.net/problem/2164
// 카드2 (시뮬레이션)
//
// 1번부터 N번까지 카드를 순서대로 쌓고, 맨 위 카드를 버리고 다음 카드를 맨 아래로 보내는 과정 반복.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const q = Array.from({length: n}, (_, i) => i + 1);
  while (q.length > 1) { q.shift(); q.push(q.shift()); }
  return q[0];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 3190,
    title: '뱀',
    tag: 'simulation',
    code: `// https://www.acmicpc.net/problem/3190
// 뱀
//
// 뱀이 이동하는 시뮬레이션. 사과를 먹으면 길이가 늘고, 못 먹으면 꼬리가 사라진다.
// 벽이나 자기 몸에 닿으면 종료. 방향 전환 명령을 큐로 관리한다.

function solve(lines) {
  const N = parseInt(lines[0].trim(), 10);
  const K = parseInt(lines[1].trim(), 10);
  const apples = new Set();
  for (let i = 2; i < 2+K; i++) {
    const [r, c] = lines[i].trim().split(' ').map(Number);
    apples.add(\`\${r},\${c}\`);
  }
  const L = parseInt(lines[2+K].trim(), 10);
  const turns = [];
  for (let i = 3+K; i < 3+K+L; i++) {
    const [t, d] = lines[i].trim().split(' ');
    turns.push([parseInt(t,10), d]);
  }

  const dr = [0,1,0,-1], dc = [1,0,-1,0];
  let dir = 0, r = 1, c = 1, time = 0;
  const body = [[r,c]];
  const bodySet = new Set([\`\${r},\${c}\`]);
  let turnIdx = 0;

  while (true) {
    time++;
    r += dr[dir]; c += dc[dir];
    if (r < 1 || r > N || c < 1 || c > N || bodySet.has(\`\${r},\${c}\`)) break;
    body.push([r,c]); bodySet.add(\`\${r},\${c}\`);
    if (apples.has(\`\${r},\${c}\`)) apples.delete(\`\${r},\${c}\`);
    else { const [tr,tc] = body.shift(); bodySet.delete(\`\${tr},\${tc}\`); }
    if (turnIdx < turns.length && turns[turnIdx][0] === time) {
      dir = turns[turnIdx][1] === 'L' ? (dir+3)%4 : (dir+1)%4;
      turnIdx++;
    }
  }
  return time;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 14891,
    title: '톱니바퀴',
    tag: 'simulation',
    code: `// https://www.acmicpc.net/problem/14891
// 톱니바퀴
//
// 4개의 톱니바퀴가 서로 맞닿아서 회전하는 시뮬레이션.
// 회전할 때 인접 바퀴의 맞닿는 부분이 같으면 돌지 않고, 다르면 반대 방향으로 돈다.

function solve(lines) {
  const wheels = [];
  for (let i = 0; i < 4; i++) wheels.push(lines[i].trim().split('').map(Number));
  const K = parseInt(lines[4].trim(), 10);

  for (let k = 0; k < K; k++) {
    const [num, dir] = lines[5+k].trim().split(' ').map(Number);
    const idx = num - 1;
    const dirs = [0,0,0,0];
    dirs[idx] = dir;
    for (let i = idx-1; i >= 0; i--) {
      if (wheels[i][2] !== wheels[i+1][6]) dirs[i] = -dirs[i+1];
      else break;
    }
    for (let i = idx+1; i < 4; i++) {
      if (wheels[i][6] !== wheels[i-1][2]) dirs[i] = -dirs[i-1];
      else break;
    }
    for (let i = 0; i < 4; i++) {
      if (dirs[i] === 1) wheels[i].unshift(wheels[i].pop());
      else if (dirs[i] === -1) wheels[i].push(wheels[i].shift());
    }
  }

  return wheels.reduce((s, w, i) => s + w[0] * (1 << i), 0);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1259,
    title: '팰린드롬수',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/1259
// 팰린드롬수
//
// 입력받은 수가 앞뒤로 같은지 확인한다.
// 문자열로 뒤집어서 비교하면 간단하게 처리할 수 있다.

function solve(lines) {
  const result = [];
  for (const line of lines) {
    const s = line.trim();
    if (!s || s === '0') break;
    result.push(s === s.split('').reverse().join('') ? 'yes' : 'no');
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 10828,
    title: '스택',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/10828
// 스택
//
// 스택 자료구조를 직접 구현하는 문제.
// push, pop, size, empty, top 연산을 처리한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const stack = [];
  const result = [];
  for (let i = 1; i <= n; i++) {
    const cmd = lines[i].trim().split(' ');
    if (cmd[0] === 'push') {
      stack.push(parseInt(cmd[1], 10));
    } else if (cmd[0] === 'pop') {
      result.push(stack.length ? stack.pop() : -1);
    } else if (cmd[0] === 'size') {
      result.push(stack.length);
    } else if (cmd[0] === 'empty') {
      result.push(stack.length === 0 ? 1 : 0);
    } else if (cmd[0] === 'top') {
      result.push(stack.length ? stack[stack.length - 1] : -1);
    }
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 18258,
    title: '큐 2',
    tag: 'queue',
    code: `// https://www.acmicpc.net/problem/18258
// 큐 2
//
// 큐 자료구조를 구현하는 문제.
// front 포인터로 shift 없이 O(1) 디큐를 구현한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const queue = [];
  let front = 0;
  const result = [];
  for (let i = 1; i <= n; i++) {
    const cmd = lines[i].trim().split(' ');
    if (cmd[0] === 'push') {
      queue.push(parseInt(cmd[1], 10));
    } else if (cmd[0] === 'pop') {
      result.push(front < queue.length ? queue[front++] : -1);
    } else if (cmd[0] === 'size') {
      result.push(queue.length - front);
    } else if (cmd[0] === 'empty') {
      result.push(front >= queue.length ? 1 : 0);
    } else if (cmd[0] === 'front') {
      result.push(front < queue.length ? queue[front] : -1);
    } else if (cmd[0] === 'back') {
      result.push(queue.length > front ? queue[queue.length - 1] : -1);
    }
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1920,
    title: '수 찾기',
    tag: 'binary-search',
    code: `// https://www.acmicpc.net/problem/1920
// 수 찾기
//
// N개의 수 중에서 주어진 수가 존재하는지 확인하는 문제.
// Set을 이용하면 O(1)로 조회할 수 있다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const set = new Set(lines[1].trim().split(' '));
  const m = parseInt(lines[2].trim(), 10);
  const queries = lines[3].trim().split(' ');
  return queries.map(x => set.has(x) ? 1 : 0).join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 7568,
    title: '덩치',
    tag: 'brute-force',
    code: `// https://www.acmicpc.net/problem/7568
// 덩치
//
// 각 사람의 덩치 등수를 구하는 문제.
// 자신보다 몸무게와 키가 모두 큰 사람의 수 + 1이 등수다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const people = [];
  for (let i = 1; i <= n; i++) {
    const [w, h] = lines[i].trim().split(' ').map(Number);
    people.push([w, h]);
  }
  return people.map(([w, h]) => {
    const rank = people.filter(([ow, oh]) => ow > w && oh > h).length + 1;
    return rank;
  }).join(' ');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2231,
    title: '분해합',
    tag: 'brute-force',
    code: `// https://www.acmicpc.net/problem/2231
// 분해합
//
// 어떤 수의 분해합은 그 수 + 각 자릿수의 합이다.
// N의 생성자를 구하는 문제. 완전 탐색으로 1부터 확인한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  for (let i = 1; i < n; i++) {
    const sum = i + String(i).split('').reduce((a, d) => a + Number(d), 0);
    if (sum === n) return String(i);
  }
  return '0';
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1748,
    title: '수 이어 쓰기 1',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/1748
// 수 이어 쓰기 1
//
// 1부터 N까지 수를 이어 쓸 때 총 자릿수를 구하는 문제.
// 자릿수별로 개수를 세서 더하면 O(logN)으로 해결된다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  let total = 0, digits = 1, start = 1;
  while (start <= n) {
    const end = Math.min(Number('9'.repeat(digits)), n);
    total += (end - start + 1) * digits;
    digits++;
    start = end + 1;
  }
  return String(total);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2292,
    title: '벌집',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/2292
// 벌집
//
// 벌집 중앙에서 N번 방까지 최소 방 개수를 구하는 문제.
// 각 층마다 6*층수 만큼 방이 늘어난다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  if (n === 1) return '1';
  let count = 1, layer = 1;
  while (count < n) {
    count += 6 * layer;
    layer++;
  }
  return String(layer);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11005,
    title: '진법 변환 2',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/11005
// 진법 변환 2
//
// 10진수 N을 B진수로 변환하는 문제.
// N을 B로 나눈 나머지를 역순으로 쌓아 올리면 된다.

function solve(lines) {
  const [n, b] = lines[0].trim().split(' ').map(Number);
  if (n === 0) return '0';
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let num = n, result = '';
  while (num > 0) {
    result = chars[num % b] + result;
    num = Math.floor(num / b);
  }
  return result;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2742,
    title: '기찍 N',
    tag: 'implementation',
    code: `// https://www.acmicpc.net/problem/2742
// 기찍 N
//
// N부터 1까지 출력하는 문제.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = [];
  for (let i = n; i >= 1; i--) arr.push(i);
  return arr.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 10817,
    title: '세 수',
    tag: 'implementation',
    code: `// https://www.acmicpc.net/problem/10817
// 세 수
//
// 세 수 중 중간값을 출력하는 문제.
// 정렬 후 중간 인덱스를 반환한다.

function solve(lines) {
  const nums = lines[0].trim().split(' ').map(Number).sort((a, b) => a - b);
  return String(nums[1]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2525,
    title: '오븐 시계',
    tag: 'implementation',
    code: `// https://www.acmicpc.net/problem/2525
// 오븐 시계
//
// 현재 시각에 조리 시간을 더한 완료 시각을 구하는 문제.
// 총 분으로 변환 후 24*60으로 나머지 연산한다.

function solve(lines) {
  const [h, m] = lines[0].trim().split(' ').map(Number);
  const c = parseInt(lines[1].trim(), 10);
  const total = (h * 60 + m + c) % (24 * 60);
  return Math.floor(total / 60) + ' ' + (total % 60);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2480,
    title: '주사위 세개',
    tag: 'implementation',
    code: `// https://www.acmicpc.net/problem/2480
// 주사위 세개
//
// 주사위 3개의 결과에 따라 상금을 계산하는 문제.
// 같은 눈의 개수에 따라 조건 분기한다.

function solve(lines) {
  const [a, b, c] = lines[0].trim().split(' ').map(Number);
  if (a === b && b === c) return String(10000 + a * 1000);
  if (a === b || a === c) return String(1000 + a * 100);
  if (b === c) return String(1000 + b * 100);
  return String(Math.max(a, b, c) * 100);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 3052,
    title: '나머지',
    tag: 'implementation',
    code: `// https://www.acmicpc.net/problem/3052
// 나머지
//
// 10개 수를 42로 나눈 나머지의 종류 개수를 구하는 문제.

function solve(lines) {
  const set = new Set();
  for (let i = 0; i < 10; i++) {
    set.add(parseInt(lines[i].trim(), 10) % 42);
  }
  return String(set.size);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1546,
    title: '평균',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/1546
// 평균
//
// 최대점수를 100으로 환산한 뒤 평균을 구하는 문제.
// 각 점수를 최대값으로 나눠 100을 곱한 뒤 평균낸다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const scores = lines[1].trim().split(' ').map(Number);
  const max = Math.max(...scores);
  const avg = scores.reduce((s, x) => s + x / max * 100, 0) / n;
  return String(avg);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2577,
    title: '숫자의 개수',
    tag: 'implementation',
    code: `// https://www.acmicpc.net/problem/2577
// 숫자의 개수
//
// A*B*C의 각 자릿수 0~9가 몇 번 나오는지 세는 문제.

function solve(lines) {
  const a = parseInt(lines[0].trim(), 10);
  const b = parseInt(lines[1].trim(), 10);
  const c = parseInt(lines[2].trim(), 10);
  const s = String(a * b * c);
  return Array.from({length: 10}, (_, i) => s.split(String(i)).length - 1).join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1085,
    title: '직사각형에서 탈출',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/1085
// 직사각형에서 탈출
//
// 직사각형 안의 한 점에서 테두리까지 최단 거리를 구하는 문제.
// x, w-x, y, h-y 중 최솟값이다.

function solve(lines) {
  const [x, y, w, h] = lines[0].trim().split(' ').map(Number);
  return String(Math.min(x, w - x, y, h - y));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2338,
    title: '긴 계산',
    tag: 'bigint',
    code: `// https://www.acmicpc.net/problem/2338
// 긴 계산
//
// 두 수의 합, 차, 곱을 구하는 문제.
// 수가 매우 크므로 BigInt를 사용한다.

function solve(lines) {
  const a = BigInt(lines[0].trim());
  const b = BigInt(lines[1].trim());
  return [a + b, a - b, a * b].join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 10430,
    title: '나머지',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/10430
// 나머지
//
// 나머지 연산의 분배 법칙을 확인하는 문제.
// (A+B)%C == (A%C + B%C)%C 등을 출력한다.

function solve(lines) {
  const [a, b, c] = lines[0].trim().split(' ').map(Number);
  return [
    (a + b) % c,
    (a % c + b % c) % c,
    (a * b) % c,
    (a % c * (b % c)) % c,
  ].join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1037,
    title: '약수',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/1037
// 약수
//
// 진약수(1과 자기 자신 제외)들로 원래 수를 구하는 문제.
// 가장 작은 약수 * 가장 큰 약수가 원래 수다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const divs = lines[1].trim().split(' ').map(Number);
  if (n === 0) return '1';
  divs.sort((a, b) => a - b);
  return String(divs[0] * divs[divs.length - 1]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2501,
    title: '약수 구하기',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/2501
// 약수 구하기
//
// N의 약수를 작은 순서로 나열할 때 K번째를 구하는 문제.
// 1부터 N까지 순회하며 약수를 모은다.

function solve(lines) {
  const [n, k] = lines[0].trim().split(' ').map(Number);
  const divs = [];
  for (let i = 1; i <= n; i++) {
    if (n % i === 0) divs.push(i);
  }
  return divs.length >= k ? String(divs[k - 1]) : '0';
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 9506,
    title: '약수들의 합',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/9506
// 약수들의 합
//
// 완전수 여부를 확인하는 문제.
// 자기 자신을 제외한 약수의 합이 자기 자신이면 완전수다.

function solve(lines) {
  const result = [];
  for (const line of lines) {
    const n = parseInt(line.trim(), 10);
    if (n === -1) break;
    const divs = [];
    for (let i = 1; i < n; i++) {
      if (n % i === 0) divs.push(i);
    }
    if (divs.reduce((a, b) => a + b, 0) === n) {
      result.push(\`\${n} = \${divs.join(' + ')}\`);
    } else {
      result.push(\`\${n} is NOT perfect.\`);
    }
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1676,
    title: '팩토리얼 0의 개수',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/1676
// 팩토리얼 0의 개수
//
// N! 뒤에 붙는 0의 개수 = 소인수 5의 개수.
// N을 5, 25, 125... 로 나눈 몫을 모두 더한다.

function solve(lines) {
  let n = parseInt(lines[0].trim(), 10);
  let count = 0;
  while (n >= 5) {
    n = Math.floor(n / 5);
    count += n;
  }
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2004,
    title: '조합 0의 개수',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/2004
// 조합 0의 개수
//
// C(n,m) 뒤에 붙는 0의 개수 = min(소인수 2의 개수, 소인수 5의 개수).
// n! - m! - (n-m)! 의 소인수 개수 차이를 구한다.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const count = (num, p) => {
    let c = 0, pw = p;
    while (pw <= num) { c += Math.floor(num / pw); pw *= p; }
    return c;
  };
  const twos = count(n, 2) - count(m, 2) - count(n - m, 2);
  const fives = count(n, 5) - count(m, 5) - count(n - m, 5);
  return String(Math.min(twos, fives));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1929,
    title: '소수 구하기',
    tag: 'number-theory',
    code: `// https://www.acmicpc.net/problem/1929
// 소수 구하기
//
// M 이상 N 이하의 소수를 모두 출력하는 문제.
// 에라토스테네스의 체로 O(N loglogN)에 처리한다.

function solve(lines) {
  const [m, n] = lines[0].trim().split(' ').map(Number);
  const sieve = new Array(n + 1).fill(true);
  sieve[0] = sieve[1] = false;
  for (let i = 2; i * i <= n; i++) {
    if (sieve[i]) {
      for (let j = i * i; j <= n; j += i) sieve[j] = false;
    }
  }
  const result = [];
  for (let i = m; i <= n; i++) {
    if (sieve[i]) result.push(i);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 6588,
    title: '골드바흐의 추측',
    tag: 'number-theory',
    code: `// https://www.acmicpc.net/problem/6588
// 골드바흐의 추측
//
// 4 이상의 짝수를 두 소수의 합으로 나타내는 문제.
// 에라토스테네스의 체로 소수를 먼저 구하고,
// 각 짝수에 대해 a + b = n인 소수 쌍을 찾는다.

function solve(lines) {
  const MAX = 1000001;
  const sieve = new Array(MAX).fill(true);
  sieve[0] = sieve[1] = false;
  for (let i = 2; i * i < MAX; i++) {
    if (sieve[i]) for (let j = i * i; j < MAX; j += i) sieve[j] = false;
  }
  const result = [];
  for (const line of lines) {
    const n = parseInt(line.trim(), 10);
    if (n === 0) break;
    let found = false;
    for (let a = 3; a <= n / 2; a += 2) {
      if (sieve[a] && sieve[n - a]) {
        result.push(\`\${n} = \${a} + \${n - a}\`);
        found = true;
        break;
      }
    }
    if (!found) result.push('Goldbach\\'s conjecture is wrong.');
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11653,
    title: '소인수분해',
    tag: 'number-theory',
    code: `// https://www.acmicpc.net/problem/11653
// 소인수분해
//
// N을 소인수분해하여 오름차순으로 출력하는 문제.
// 2부터 sqrt(N)까지 나눠가며 소인수를 찾는다.

function solve(lines) {
  let n = parseInt(lines[0].trim(), 10);
  const result = [];
  for (let i = 2; i * i <= n; i++) {
    while (n % i === 0) {
      result.push(i);
      n = Math.floor(n / i);
    }
  }
  if (n > 1) result.push(n);
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1934,
    title: '최소공배수',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/1934
// 최소공배수
//
// 두 수의 최소공배수를 구하는 문제.
// LCM = a * b / GCD(a, b)

function solve(lines) {
  const t = parseInt(lines[0].trim(), 10);
  const result = [];
  const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
  for (let i = 1; i <= t; i++) {
    const [a, b] = lines[i].trim().split(' ').map(Number);
    result.push(a * b / gcd(a, b));
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2609,
    title: '최대공약수와 최소공배수',
    tag: 'math',
    code: `// https://www.acmicpc.net/problem/2609
// 최대공약수와 최소공배수
//
// 유클리드 호제법으로 GCD를 구하고 LCM을 계산한다.

function solve(lines) {
  const [a, b] = lines[0].trim().split(' ').map(Number);
  const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
  const g = gcd(a, b);
  return \`\${g}\\n\${a * b / g}\`;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1152,
    title: '단어의 개수',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/1152
// 단어의 개수
//
// 공백으로 구분된 단어의 수를 세는 문제.
// trim 후 split하면 된다.

function solve(lines) {
  const s = lines[0].trim();
  if (!s) return '0';
  return String(s.split(/\\s+/).length);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2908,
    title: '상수',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/2908
// 상수
//
// 두 세 자리 수를 거꾸로 읽어서 더 큰 수를 출력하는 문제.

function solve(lines) {
  const [a, b] = lines[0].trim().split(' ');
  const ra = parseInt(a.split('').reverse().join(''), 10);
  const rb = parseInt(b.split('').reverse().join(''), 10);
  return String(Math.max(ra, rb));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 5622,
    title: '다이얼',
    tag: 'implementation',
    code: `// https://www.acmicpc.net/problem/5622
// 다이얼
//
// 전화 다이얼로 단어를 입력할 때 걸리는 시간을 구하는 문제.
// 각 문자가 속한 번호를 찾아 (번호+1)초씩 더한다.

function solve(lines) {
  const s = lines[0].trim();
  const mapping = 'ADGJMPTW';
  let total = 0;
  for (const c of s) {
    let dial = 2;
    for (let i = 0; i < mapping.length; i++) {
      if (c < mapping[i]) { dial = i + 2; break; }
      if (i === mapping.length - 1) dial = 10;
    }
    total += dial + 1;
  }
  return String(total);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2941,
    title: '크로아티아 알파벳',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/2941
// 크로아티아 알파벳
//
// 크로아티아 알파벳 특수 문자들을 처리해서 글자 수를 세는 문제.
// 길이가 긴 것부터 replace해서 단일 문자로 치환 후 길이를 반환한다.

function solve(lines) {
  const specials = ['c=', 'c-', 'dz=', 'd-', 'lj', 'nj', 's=', 'z='];
  let s = lines[0].trim();
  for (const sp of specials) s = s.split(sp).join('*');
  return String(s.length);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1543,
    title: '문서 검색',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/1543
// 문서 검색
//
// 문서에서 단어가 겹치지 않게 최대 몇 번 나타나는지 세는 문제.
// indexOf로 찾고 해당 위치 이후를 계속 탐색한다.

function solve(lines) {
  const doc = lines[0];
  const word = lines[1].trim();
  let count = 0, pos = 0;
  while ((pos = doc.indexOf(word, pos)) !== -1) {
    count++;
    pos += word.length;
  }
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11655,
    title: 'ROT13',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/11655
// ROT13
//
// 알파벳을 13칸씩 밀어서 암호화하는 ROT13 문제.
// 대소문자 각각 처리하고 나머지는 그대로 출력한다.

function solve(lines) {
  return lines[0].split('').map(c => {
    if (c >= 'a' && c <= 'z') return String.fromCharCode((c.charCodeAt(0) - 97 + 13) % 26 + 97);
    if (c >= 'A' && c <= 'Z') return String.fromCharCode((c.charCodeAt(0) - 65 + 13) % 26 + 65);
    return c;
  }).join('');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 10809,
    title: '알파벳 찾기',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/10809
// 알파벳 찾기
//
// 단어에서 각 알파벳이 처음 등장하는 위치를 출력하는 문제.
// 없으면 -1, 있으면 첫 인덱스를 출력한다.

function solve(lines) {
  const s = lines[0].trim();
  return Array.from({length: 26}, (_, i) => {
    const idx = s.indexOf(String.fromCharCode(97 + i));
    return idx;
  }).join(' ');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2743,
    title: '단어 길이 재기',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/2743
// 단어 길이 재기
//
// 단어의 길이를 출력하는 문제.

function solve(lines) {
  return String(lines[0].trim().length);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1157,
    title: '단어 공부',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/1157
// 단어 공부
//
// 대소문자 구분 없이 가장 많이 사용된 알파벳을 출력하는 문제.
// 최댓값이 여럿이면 ?를 출력한다.

function solve(lines) {
  const s = lines[0].trim().toUpperCase();
  const count = {};
  for (const c of s) count[c] = (count[c] || 0) + 1;
  const max = Math.max(...Object.values(count));
  const winners = Object.keys(count).filter(k => count[k] === max);
  return winners.length > 1 ? '?' : winners[0];
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2563,
    title: '색종이',
    tag: 'implementation',
    code: `// https://www.acmicpc.net/problem/2563
// 색종이
//
// 100*100 도화지에 10*10 색종이를 붙였을 때 색칠된 넓이를 구하는 문제.
// 2차원 배열에 색종이 영역을 표시하고 합산한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const board = Array.from({length: 100}, () => new Array(100).fill(0));
  for (let i = 1; i <= n; i++) {
    const [x, y] = lines[i].trim().split(' ').map(Number);
    for (let r = y; r < y + 10; r++) {
      for (let c = x; c < x + 10; c++) board[r][c] = 1;
    }
  }
  return String(board.flat().reduce((s, v) => s + v, 0));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 10798,
    title: '세로읽기',
    tag: 'implementation',
    code: `// https://www.acmicpc.net/problem/10798
// 세로읽기
//
// 5줄의 단어를 세로로 읽어 출력하는 문제.
// 각 열 인덱스 순서로 문자를 모은다.

function solve(lines) {
  const rows = lines.slice(0, 5).map(l => l.trimEnd());
  const maxLen = Math.max(...rows.map(r => r.length));
  let result = '';
  for (let c = 0; c < maxLen; c++) {
    for (const row of rows) {
      if (c < row.length) result += row[c];
    }
  }
  return result;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1316,
    title: '그룹 단어 체커',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/1316
// 그룹 단어 체커
//
// 그룹 단어란 연속하지 않은 같은 문자가 없는 단어다.
// 한 번 등장한 뒤 다시 등장하면 그룹 단어가 아니다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  let count = 0;
  for (let i = 1; i <= n; i++) {
    const word = lines[i].trim();
    const seen = new Set();
    let prev = '', ok = true;
    for (const c of word) {
      if (c !== prev) {
        if (seen.has(c)) { ok = false; break; }
        seen.add(c);
        prev = c;
      }
    }
    if (ok) count++;
  }
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1476,
    title: '날짜 계산',
    tag: 'brute-force',
    code: `// https://www.acmicpc.net/problem/1476
// 날짜 계산
//
// 세 달력(E: 15, S: 28, M: 19)이 주어진 날짜에 처음 맞는 연도를 구하는 문제.
// 완전 탐색으로 연도를 늘려가며 확인한다.

function solve(lines) {
  const [e, s, m] = lines[0].trim().split(' ').map(Number);
  let year = 1;
  while (true) {
    if ((year - 1) % 15 + 1 === e && (year - 1) % 28 + 1 === s && (year - 1) % 19 + 1 === m) {
      return String(year);
    }
    year++;
  }
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1107,
    title: '리모컨',
    tag: 'brute-force',
    code: `// https://www.acmicpc.net/problem/1107
// 리모컨
//
// 고장난 버튼이 있을 때 채널 N에 도달하는 최소 버튼 조작 수.
// 모든 채널 번호를 완전 탐색하면서 버튼 조합 가능 여부 확인 후,
// |목표채널 - 현재채널| + 자릿수를 비교해 최솟값을 구한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const m = parseInt(lines[1].trim(), 10);
  const broken = new Set(m > 0 ? lines[2].trim().split(' ') : []);

  const canPress = (num) => {
    const s = String(num);
    return [...s].every(d => !broken.has(d));
  };

  let ans = Math.abs(n - 100);
  for (let ch = 0; ch <= 1000000; ch++) {
    if (canPress(ch)) {
      ans = Math.min(ans, String(ch).length + Math.abs(n - ch));
    }
  }
  return String(ans);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 3085,
    title: '사탕 게임',
    tag: 'brute-force',
    code: `// https://www.acmicpc.net/problem/3085
// 사탕 게임
//
// 인접한 두 칸을 한 번 교환한 후 같은 색 사탕의 최대 연속 개수를 구하는 문제.
// 모든 인접 쌍을 교환 후 최댓값을 계산하고 복구한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const board = [];
  for (let i = 1; i <= n; i++) board.push(lines[i].trim().split(''));

  const maxRun = () => {
    let best = 1;
    for (let r = 0; r < n; r++) {
      let cnt = 1;
      for (let c = 1; c < n; c++) {
        cnt = board[r][c] === board[r][c-1] ? cnt + 1 : 1;
        best = Math.max(best, cnt);
      }
    }
    for (let c = 0; c < n; c++) {
      let cnt = 1;
      for (let r = 1; r < n; r++) {
        cnt = board[r][c] === board[r-1][c] ? cnt + 1 : 1;
        best = Math.max(best, cnt);
      }
    }
    return best;
  };

  let ans = 1;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (c + 1 < n) {
        [board[r][c], board[r][c+1]] = [board[r][c+1], board[r][c]];
        ans = Math.max(ans, maxRun());
        [board[r][c], board[r][c+1]] = [board[r][c+1], board[r][c]];
      }
      if (r + 1 < n) {
        [board[r][c], board[r+1][c]] = [board[r+1][c], board[r][c]];
        ans = Math.max(ans, maxRun());
        [board[r][c], board[r+1][c]] = [board[r+1][c], board[r][c]];
      }
    }
  }
  return String(ans);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2615,
    title: '오목',
    tag: 'implementation',
    code: `// https://www.acmicpc.net/problem/2615
// 오목
//
// 오목판에서 5목 여부와 위치를 판별하는 문제.
// 가로/세로/대각선 4방향으로 5개 연속 여부를 확인한다.
// 6목은 오목이 아니므로 정확히 5개인지 체크한다.

function solve(lines) {
  const board = [];
  for (let i = 0; i < 19; i++) board.push(lines[i].trim().split(' ').map(Number));

  const dirs = [[0,1],[1,0],[1,1],[1,-1]];
  for (let r = 0; r < 19; r++) {
    for (let c = 0; c < 19; c++) {
      if (!board[r][c]) continue;
      const color = board[r][c];
      for (const [dr, dc] of dirs) {
        let count = 1;
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 19 && nc >= 0 && nc < 19 && board[nr][nc] === color) {
          count++; nr += dr; nc += dc;
        }
        const pr = r - dr, pc = c - dc;
        const before = pr >= 0 && pr < 19 && pc >= 0 && pc < 19 && board[pr][pc] === color;
        if (count === 5 && !before) return \`\${color}\\n\${r+1} \${c+1}\`;
      }
    }
  }
  return '0';
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1021,
    title: '회전하는 큐',
    tag: 'queue',
    code: `// https://www.acmicpc.net/problem/1021
// 회전하는 큐
//
// 덱에서 원하는 원소를 꺼낼 때 왼쪽/오른쪽 회전 최솟값을 구하는 문제.
// 각 원소의 위치에 따라 왼쪽·오른쪽 중 더 짧은 방향을 선택한다.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const targets = lines[1].trim().split(' ').map(Number);
  const deq = Array.from({length: n}, (_, i) => i + 1);
  let ops = 0;
  for (const t of targets) {
    let idx = deq.indexOf(t);
    const left = idx;
    const right = deq.length - idx;
    if (left <= right) {
      ops += left;
      for (let i = 0; i < left; i++) deq.push(deq.shift());
    } else {
      ops += right;
      for (let i = 0; i < right; i++) deq.unshift(deq.pop());
    }
    deq.shift();
  }
  return String(ops);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1966,
    title: '프린터 큐',
    tag: 'queue',
    code: `// https://www.acmicpc.net/problem/1966
// 프린터 큐
//
// 중요도 기반 프린터 큐에서 특정 문서가 몇 번째로 출력되는지 구하는 문제.
// 큐에서 현재 문서보다 중요도 높은 것이 있으면 뒤로 보낸다.

function solve(lines) {
  const t = parseInt(lines[0].trim(), 10);
  const result = [];
  for (let i = 0; i < t; i++) {
    const [n, m] = lines[1 + i * 2].trim().split(' ').map(Number);
    const priorities = lines[2 + i * 2].trim().split(' ').map(Number);
    const queue = priorities.map((p, idx) => [p, idx]);
    let count = 0;
    while (queue.length) {
      const [p, idx] = queue.shift();
      if (queue.some(([qp]) => qp > p)) {
        queue.push([p, idx]);
      } else {
        count++;
        if (idx === m) { result.push(count); break; }
      }
    }
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11286,
    title: '절댓값 힙',
    tag: 'heap',
    code: `// https://www.acmicpc.net/problem/11286
// 절댓값 힙
//
// 절댓값이 가장 작은 값을 출력하는 힙 연산 문제.
// 같은 절댓값이면 음수 먼저 출력한다.
// MinHeap을 커스텀 비교자로 구현한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const heap = [];

  const push = (v) => {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      const a = heap[i], b = heap[p];
      if (Math.abs(a) < Math.abs(b) || (Math.abs(a) === Math.abs(b) && a < b)) {
        heap[i] = b; heap[p] = a; i = p;
      } else break;
    }
  };

  const pop = () => {
    if (!heap.length) return 0;
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let s = i, l = 2*i+1, r = 2*i+2;
        const better = (a, b) => Math.abs(a) < Math.abs(b) || (Math.abs(a) === Math.abs(b) && a < b);
        if (l < heap.length && better(heap[l], heap[s])) s = l;
        if (r < heap.length && better(heap[r], heap[s])) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]]; i = s;
      }
    }
    return top;
  };

  const result = [];
  for (let i = 1; i <= n; i++) {
    const x = parseInt(lines[i].trim(), 10);
    if (x === 0) result.push(pop());
    else push(x);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1197,
    title: '최소 스패닝 트리',
    tag: 'mst',
    code: `// https://www.acmicpc.net/problem/1197
// 최소 스패닝 트리
//
// 크루스칼 알고리즘으로 MST를 구하는 문제.
// 간선을 가중치 기준 정렬 후, 유니온 파인드로 사이클 여부를 확인하며 추가한다.

function solve(lines) {
  const [v, e] = lines[0].trim().split(' ').map(Number);
  const edges = [];
  for (let i = 1; i <= e; i++) {
    const [a, b, c] = lines[i].trim().split(' ').map(Number);
    edges.push([c, a, b]);
  }
  edges.sort((x, y) => x[0] - y[0]);

  const parent = Array.from({length: v + 1}, (_, i) => i);
  const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x]));
  const union = (a, b) => { parent[find(a)] = find(b); };

  let total = 0;
  for (const [w, a, b] of edges) {
    if (find(a) !== find(b)) { union(a, b); total += w; }
  }
  return String(total);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11724,
    title: '연결 요소의 개수',
    tag: 'graph',
    code: `// https://www.acmicpc.net/problem/11724
// 연결 요소의 개수
//
// 무방향 그래프에서 연결 요소의 개수를 구하는 문제.
// BFS/DFS로 방문하지 않은 노드를 탐색할 때마다 카운트를 늘린다.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const adj = Array.from({length: n + 1}, () => []);
  for (let i = 1; i <= m; i++) {
    const [u, v] = lines[i].trim().split(' ').map(Number);
    adj[u].push(v); adj[v].push(u);
  }
  const visited = new Array(n + 1).fill(false);
  let count = 0;
  for (let i = 1; i <= n; i++) {
    if (!visited[i]) {
      count++;
      const stack = [i];
      while (stack.length) {
        const node = stack.pop();
        if (visited[node]) continue;
        visited[node] = true;
        for (const nb of adj[node]) if (!visited[nb]) stack.push(nb);
      }
    }
  }
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1012,
    title: '유기농 배추',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/1012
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
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2178,
    title: '미로 탐색',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/2178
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
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 7576,
    title: '토마토',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/7576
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
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1260,
    title: 'DFS와 BFS',
    tag: 'graph',
    code: `// https://www.acmicpc.net/problem/1260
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

  return dfsResult.join(' ')+'\\n'+bfsResult.join(' ');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2667,
    title: '단지번호붙이기',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/2667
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
  return sizes.length+'\\n'+sizes.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11399,
    title: 'ATM',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/11399
// ATM
//
// 각 사람이 돈을 인출하는 시간의 합을 최소화하는 문제.
// 처리 시간이 짧은 사람부터 줄을 세우면 된다.
// 정렬 후 누적합을 구한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const times = lines[1].trim().split(' ').map(Number).sort((a,b)=>a-b);
  let total=0, running=0;
  for(const t of times){running+=t;total+=running;}
  return String(total);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1931,
    title: '회의실배정',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/1931
// 회의실배정
//
// 한 개의 회의실에 최대한 많은 회의를 배정하는 문제.
// 종료 시간이 빠른 순서로 정렬하고, 같으면 시작이 빠른 순으로 정렬 후
// 현재 종료 시간 이후에 시작하는 회의만 선택한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const meetings = [];
  for(let i=1;i<=n;i++){
    const[s,e]=lines[i].trim().split(' ').map(Number);
    meetings.push([s,e]);
  }
  meetings.sort((a,b)=>a[1]!==b[1]?a[1]-b[1]:a[0]-b[0]);
  let count=0, end=0;
  for(const[s,e] of meetings){
    if(s>=end){count++;end=e;}
  }
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11047,
    title: '동전 0',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/11047
// 동전 0
//
// 동전으로 K원을 만들 때 최소 동전 개수를 구하는 문제.
// 큰 단위부터 최대한 사용하는 그리디다.
// 각 동전이 이전 동전의 배수일 때 그리디가 성립한다.

function solve(lines) {
  const [n, k] = lines[0].trim().split(' ').map(Number);
  const coins = [];
  for(let i=1;i<=n;i++) coins.push(parseInt(lines[i].trim(),10));
  let rem=k, count=0;
  for(let i=n-1;i>=0;i--){
    count+=Math.floor(rem/coins[i]);
    rem%=coins[i];
  }
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2217,
    title: '로프',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/2217
// 로프
//
// K개의 로프를 동시에 사용할 때 들 수 있는 최대 중량을 구하는 문제.
// 내림차순 정렬 후 i번째 로프까지 사용할 때 = rope[i] * (i+1)의 최댓값이다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const ropes = [];
  for(let i=1;i<=n;i++) ropes.push(parseInt(lines[i].trim(),10));
  ropes.sort((a,b)=>b-a);
  let ans=0;
  for(let i=0;i<n;i++) ans=Math.max(ans,ropes[i]*(i+1));
  return String(ans);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1912,
    title: '연속합',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1912
// 연속합
//
// 연속된 수들의 합이 최대가 되는 부분 배열을 찾는 문제.
// 카데인 알고리즘(Kadane's algorithm): dp[i] = max(arr[i], dp[i-1]+arr[i])
// 이전까지 최대 연속합에 현재 값을 더한 것과 현재 값 단독을 비교해 더 큰 쪽 선택.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = lines[1].trim().split(' ').map(Number);
  let maxSum = arr[0], cur = arr[0];
  for (let i = 1; i < n; i++) {
    cur = Math.max(arr[i], cur + arr[i]);
    maxSum = Math.max(maxSum, cur);
  }
  return String(maxSum);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11053,
    title: '가장 긴 증가하는 부분 수열',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/11053
// 가장 긴 증가하는 부분 수열
//
// LIS(Longest Increasing Subsequence) 기본 문제.
// dp[i] = arr[i]로 끝나는 LIS의 최대 길이.
// 이전 모든 j < i에 대해 arr[j] < arr[i]이면 dp[i] = max(dp[i], dp[j]+1).

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = lines[1].trim().split(' ').map(Number);
  const dp = new Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (arr[j] < arr[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
    }
  }
  return String(Math.max(...dp));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2606,
    title: '바이러스',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/2606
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
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1697,
    title: '숨바꼭질',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/1697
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
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 7569,
    title: '토마토',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/7569
// 토마토 (3D)
//
// 3차원 상자에서 익은 토마토가 인접한 토마토를 익히는 BFS 문제.
// 6방향(상하좌우앞뒤)으로 BFS를 수행하고 최대 거리를 반환.
// 아직 덜 익은 토마토가 남으면 -1 반환.

function solve(lines) {
  const [M, N, H] = lines[0].trim().split(' ').map(Number);
  const box = [];
  const queue = [];
  for (let h = 0; h < H; h++) {
    box.push([]);
    for (let n = 0; n < N; n++) {
      const row = lines[1 + h * N + n].trim().split(' ').map(Number);
      box[h].push(row);
      for (let m = 0; m < M; m++) {
        if (row[m] === 1) queue.push([h, n, m, 0]);
      }
    }
  }
  const dh = [1,-1,0,0,0,0], dn = [0,0,1,-1,0,0], dm = [0,0,0,0,1,-1];
  let maxDay = 0;
  let qi = 0;
  while (qi < queue.length) {
    const [ch, cn, cm, day] = queue[qi++];
    for (let d = 0; d < 6; d++) {
      const nh = ch + dh[d], nn = cn + dn[d], nm = cm + dm[d];
      if (nh >= 0 && nh < H && nn >= 0 && nn < N && nm >= 0 && nm < M && box[nh][nn][nm] === 0) {
        box[nh][nn][nm] = 1;
        maxDay = Math.max(maxDay, day + 1);
        queue.push([nh, nn, nm, day + 1]);
      }
    }
  }
  for (let h = 0; h < H; h++)
    for (let n = 0; n < N; n++)
      for (let m = 0; m < M; m++)
        if (box[h][n][m] === 0) return '-1';
  return String(maxDay);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1300,
    title: 'K번째 수',
    tag: 'binary-search',
    code: `// https://www.acmicpc.net/problem/1300
// K번째 수
//
// N×N 배열 B[i][j] = i*j에서 K번째 수를 이분탐색으로 구한다.
// mid보다 작거나 같은 수의 개수 = sum of min(mid/i, N) for i=1..N.
// count(mid) >= K인 최솟값을 이분탐색으로 찾는다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const k = parseInt(lines[1].trim(), 10);
  let lo = 1, hi = k;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let cnt = 0;
    for (let i = 1; i <= n; i++) cnt += Math.min(Math.floor(mid / i), n);
    if (cnt >= k) hi = mid;
    else lo = mid + 1;
  }
  return String(lo);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11004,
    title: 'K번째 수',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/11004
// K번째 수
//
// N개의 수를 정렬하고 K번째 수를 출력하는 문제.
// 자바스크립트 기본 정렬은 문자열 기반이므로 비교 함수 명시 필수.

function solve(lines) {
  const [n, k] = lines[0].trim().split(' ').map(Number);
  const arr = lines[1].trim().split(' ').map(Number);
  arr.sort((a, b) => a - b);
  return String(arr[k - 1]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1764,
    title: '듣보잡',
    tag: 'set',
    code: `// https://www.acmicpc.net/problem/1764
// 듣보잡
//
// 듣도 못한 사람 목록과 보도 못한 사람 목록의 교집합을 구한다.
// Set에 첫 번째 목록을 저장하고, 두 번째 목록을 순회하며 교집합을 찾는다.
// 결과는 사전순으로 정렬하여 출력한다.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const setA = new Set();
  for (let i = 1; i <= n; i++) setA.add(lines[i].trim());
  const result = [];
  for (let i = n + 1; i <= n + m; i++) {
    const name = lines[i].trim();
    if (setA.has(name)) result.push(name);
  }
  result.sort();
  return result.length + '\\n' + result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 5052,
    title: '전화번호 목록',
    tag: 'trie',
    code: `// https://www.acmicpc.net/problem/5052
// 전화번호 목록
//
// 전화번호부에서 어떤 번호가 다른 번호의 접두어인지 판별한다.
// 정렬 후 인접한 두 번호만 비교하면 된다: 정렬 시 접두어 관계이면 반드시 인접.

function solve(lines) {
  let idx = 0;
  const t = parseInt(lines[idx++].trim(), 10);
  const results = [];
  for (let i = 0; i < t; i++) {
    const n = parseInt(lines[idx++].trim(), 10);
    const nums = [];
    for (let j = 0; j < n; j++) nums.push(lines[idx++].trim());
    nums.sort();
    let ok = true;
    for (let j = 0; j < n - 1; j++) {
      if (nums[j + 1].startsWith(nums[j])) { ok = false; break; }
    }
    results.push(ok ? 'YES' : 'NO');
  }
  return results.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1389,
    title: '케빈 베이컨의 6단계 법칙',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/1389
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
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11724,
    title: '연결 요소의 개수',
    tag: 'graph',
    code: `// https://www.acmicpc.net/problem/11724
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
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1463,
    title: '1로 만들기',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1463
// 1로 만들기
//
// 정수 N에서 1을 빼거나, 2 또는 3으로 나누는 연산을 최소로 하여 1을 만드는 문제.
// dp[i] = i를 1로 만들기 위한 최소 연산 횟수.
// dp[i] = min(dp[i-1], dp[i/2], dp[i/3]) + 1

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const dp = new Array(n + 1).fill(Infinity);
  dp[1] = 0;
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + 1;
    if (i % 2 === 0) dp[i] = Math.min(dp[i], dp[i / 2] + 1);
    if (i % 3 === 0) dp[i] = Math.min(dp[i], dp[i / 3] + 1);
  }
  return String(dp[n]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 9461,
    title: '파도반 수열',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/9461
// 파도반 수열
//
// P(1)=P(2)=P(3)=1, P(n)=P(n-2)+P(n-3) 점화식을 따르는 수열.
// N이 최대 100이므로 BigInt 없이 처리 가능하다.

function solve(lines) {
  const t = parseInt(lines[0].trim(), 10);
  const maxN = 101;
  const dp = new Array(maxN).fill(0);
  dp[1] = dp[2] = dp[3] = 1;
  for (let i = 4; i < maxN; i++) dp[i] = dp[i - 2] + dp[i - 3];
  const result = [];
  for (let i = 1; i <= t; i++) result.push(dp[parseInt(lines[i].trim(), 10)]);
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11726,
    title: '2×n 타일링',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/11726
// 2×n 타일링
//
// 2×n 직사각형을 1×2, 2×1 타일로 채우는 방법의 수.
// dp[n] = dp[n-1] + dp[n-2] (피보나치 형태).
// 답을 10007로 나눈 나머지를 출력한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const dp = new Array(n + 1).fill(0);
  dp[1] = 1;
  if (n >= 2) dp[2] = 2;
  for (let i = 3; i <= n; i++) dp[i] = (dp[i - 1] + dp[i - 2]) % 10007;
  return String(dp[n]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11727,
    title: '2×n 타일링 2',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/11727
// 2×n 타일링 2
//
// 2×n 직사각형을 1×2, 2×1, 2×2 타일로 채우는 방법의 수.
// dp[n] = dp[n-1] + 2*dp[n-2] (2×2 타일을 추가로 고려).
// 답을 10007로 나눈 나머지를 출력한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const dp = new Array(n + 1).fill(0);
  dp[1] = 1;
  if (n >= 2) dp[2] = 3;
  for (let i = 3; i <= n; i++) dp[i] = (dp[i - 1] + 2 * dp[i - 2]) % 10007;
  return String(dp[n]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1003,
    title: '피보나치 함수',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1003
// 피보나치 함수
//
// fibonacci(n) 호출 시 0과 1이 각각 몇 번 출력되는지 세는 문제.
// cnt0[n] = cnt0[n-1] + cnt0[n-2], cnt1[n] = cnt1[n-1] + cnt1[n-2]
// 초기값: cnt0[0]=1,cnt1[0]=0 / cnt0[1]=0,cnt1[1]=1

function solve(lines) {
  const t = parseInt(lines[0].trim(), 10);
  const MAX = 41;
  const c0 = new Array(MAX).fill(0), c1 = new Array(MAX).fill(0);
  c0[0] = 1; c1[0] = 0; c0[1] = 0; c1[1] = 1;
  for (let i = 2; i < MAX; i++) { c0[i] = c0[i-1]+c0[i-2]; c1[i] = c1[i-1]+c1[i-2]; }
  const result = [];
  for (let i = 1; i <= t; i++) {
    const n = parseInt(lines[i].trim(), 10);
    result.push(c0[n] + ' ' + c1[n]);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1149,
    title: 'RGB거리',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1149
// RGB거리
//
// N개의 집을 각각 R/G/B로 칠하되, 인접한 집은 같은 색이면 안 된다.
// dp[i][c] = i번째 집을 c색으로 칠했을 때 최소 비용.
// dp[i][0] = cost[i][0] + min(dp[i-1][1], dp[i-1][2])

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const dp = [];
  for (let i = 1; i <= n; i++) dp.push(lines[i].trim().split(' ').map(Number));
  for (let i = 1; i < n; i++) {
    dp[i][0] += Math.min(dp[i-1][1], dp[i-1][2]);
    dp[i][1] += Math.min(dp[i-1][0], dp[i-1][2]);
    dp[i][2] += Math.min(dp[i-1][0], dp[i-1][1]);
  }
  return String(Math.min(...dp[n-1]));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2579,
    title: '계단 오르기',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/2579
// 계단 오르기
//
// 계단을 오를 때 연속 3개를 밟을 수 없고 마지막 계단은 반드시 밟아야 한다.
// dp[i][1] = i번째를 혼자, dp[i][2] = 직전과 함께 밟았을 때 최대 점수.
// dp[i][1] = max(dp[i-2][1], dp[i-2][2]) + s[i]
// dp[i][2] = dp[i-1][1] + s[i]

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const s = [];
  for (let i = 1; i <= n; i++) s.push(parseInt(lines[i].trim(), 10));
  if (n === 1) return String(s[0]);
  if (n === 2) return String(s[0] + s[1]);
  const dp = Array.from({ length: n }, () => [0, 0, 0]);
  dp[0][1] = dp[0][2] = s[0];
  dp[1][1] = s[1];
  dp[1][2] = s[0] + s[1];
  for (let i = 2; i < n; i++) {
    dp[i][1] = Math.max(dp[i-2][1], dp[i-2][2]) + s[i];
    dp[i][2] = dp[i-1][1] + s[i];
  }
  return String(Math.max(dp[n-1][1], dp[n-1][2]));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1932,
    title: '정수 삼각형',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1932
// 정수 삼각형
//
// 삼각형 꼭대기에서 바닥까지 경로의 합이 최대인 경로를 구한다.
// dp[i][j] = 위치 (i,j)까지 최대 합. 위에서 올 수 있는 경우를 모두 고려.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const dp = [];
  for (let i = 0; i < n; i++) dp.push(lines[i + 1].trim().split(' ').map(Number));
  for (let i = 1; i < n; i++) {
    for (let j = 0; j <= i; j++) {
      const left = j > 0 ? dp[i-1][j-1] : -Infinity;
      const right = j < i ? dp[i-1][j] : -Infinity;
      dp[i][j] += Math.max(left, right);
    }
  }
  return String(Math.max(...dp[n-1]));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11048,
    title: '이동하기',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/11048
// 이동하기
//
// N×M 격자에서 (1,1)에서 (N,M)까지 이동하며 얻을 수 있는 최대 사탕 수.
// 오른쪽, 아래, 오른쪽아래 대각선으로만 이동 가능.
// dp[i][j] = max(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + candy[i][j]

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const dp = [];
  for (let i = 0; i < n; i++) dp.push(lines[i + 1].trim().split(' ').map(Number));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (i === 0 && j === 0) continue;
      const up = i > 0 ? dp[i-1][j] : 0;
      const left = j > 0 ? dp[i][j-1] : 0;
      const diag = i > 0 && j > 0 ? dp[i-1][j-1] : 0;
      dp[i][j] += Math.max(up, left, diag);
    }
  }
  return String(dp[n-1][m-1]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1890,
    title: '점프',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1890
// 점프
//
// N×N 격자에서 (0,0)에서 (N-1,N-1)까지 이동하는 경우의 수.
// 각 칸의 값만큼 오른쪽 또는 아래로 점프한다.
// dp[i][j] = (i,j)에 도달하는 경우의 수. 큰 수이므로 BigInt 사용.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const grid = [];
  for (let i = 0; i < n; i++) grid.push(lines[i + 1].trim().split(' ').map(Number));
  const dp = Array.from({ length: n }, () => new Array(n).fill(0n));
  dp[0][0] = 1n;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (dp[i][j] === 0n || grid[i][j] === 0) continue;
      const v = grid[i][j];
      if (i + v < n) dp[i + v][j] += dp[i][j];
      if (j + v < n) dp[i][j + v] += dp[i][j];
    }
  }
  return String(dp[n-1][n-1]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1562,
    title: '계단 수',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1562
// 계단 수
//
// 길이가 N인 계단 수 중 0~9가 모두 등장하는 수의 개수.
// 계단 수: 인접한 자리 차이가 1. dp[자리][마지막숫자][방문집합] 비트마스크 DP.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const MOD = 1000000000n;
  const FULL = (1 << 10) - 1;
  // dp[digit][visited] indexed by last digit
  let dp = Array.from({ length: 10 }, () => new Array(1 << 10).fill(0n));
  for (let d = 1; d <= 9; d++) dp[d][1 << d] = 1n;
  for (let i = 1; i < n; i++) {
    const ndp = Array.from({ length: 10 }, () => new Array(1 << 10).fill(0n));
    for (let d = 0; d < 10; d++) {
      for (let v = 0; v < (1 << 10); v++) {
        if (dp[d][v] === 0n) continue;
        for (const nd of [d - 1, d + 1]) {
          if (nd < 0 || nd > 9) continue;
          ndp[nd][v | (1 << nd)] = (ndp[nd][v | (1 << nd)] + dp[d][v]) % MOD;
        }
      }
    }
    dp = ndp;
  }
  let ans = 0n;
  for (let d = 0; d < 10; d++) ans = (ans + dp[d][FULL]) % MOD;
  return String(ans);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11657,
    title: '타임머신',
    tag: 'bellman-ford',
    code: `// https://www.acmicpc.net/problem/11657
// 타임머신
//
// 음수 간선이 있는 그래프에서 1번 노드에서 최단 거리를 구하는 벨만-포드 문제.
// N-1번 완화 후 N번째에도 완화가 되면 음수 사이클 존재.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const edges = [];
  for (let i = 1; i <= m; i++) {
    const [a, b, c] = lines[i].trim().split(' ').map(Number);
    edges.push([a, b, c]);
  }
  const INF = Infinity;
  const dist = new Array(n + 1).fill(INF);
  dist[1] = 0;
  for (let i = 0; i < n - 1; i++) {
    for (const [a, b, c] of edges) {
      if (dist[a] !== INF && dist[a] + c < dist[b]) dist[b] = dist[a] + c;
    }
  }
  for (const [a, b, c] of edges) {
    if (dist[a] !== INF && dist[a] + c < dist[b]) return '-1';
  }
  const result = [];
  for (let i = 2; i <= n; i++) result.push(dist[i] === INF ? -1 : dist[i]);
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1753,
    title: '최단경로',
    tag: 'dijkstra',
    code: `// https://www.acmicpc.net/problem/1753
// 최단경로 (다익스트라)
//
// 방향 그래프에서 주어진 시작점으로부터 모든 정점까지 최단 경로.
// 우선순위 큐(최소 힙)를 사용한 다익스트라 알고리즘.

function solve(lines) {
  const [v, e] = lines[0].trim().split(' ').map(Number);
  const start = parseInt(lines[1].trim(), 10);
  const adj = Array.from({ length: v + 1 }, () => []);
  for (let i = 2; i <= e + 1; i++) {
    const [u, w, c] = lines[i].trim().split(' ').map(Number);
    adj[u].push([w, c]);
  }
  const dist = new Array(v + 1).fill(Infinity);
  dist[start] = 0;
  // min-heap: [cost, node]
  const heap = [[0, start]];
  while (heap.length) {
    heap.sort((a, b) => a[0] - b[0]);
    const [d, u] = heap.shift();
    if (d > dist[u]) continue;
    for (const [next, cost] of adj[u]) {
      if (dist[u] + cost < dist[next]) {
        dist[next] = dist[u] + cost;
        heap.push([dist[next], next]);
      }
    }
  }
  const result = [];
  for (let i = 1; i <= v; i++) result.push(dist[i] === Infinity ? 'INF' : dist[i]);
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1916,
    title: '최소비용 구하기',
    tag: 'dijkstra',
    code: `// https://www.acmicpc.net/problem/1916
// 최소비용 구하기
//
// 도시 간 이동 비용의 최솟값을 다익스트라로 구한다.
// 단일 출발-단일 도착 최단 경로 문제.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const m = parseInt(lines[1].trim(), 10);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 2; i <= m + 1; i++) {
    const [a, b, c] = lines[i].trim().split(' ').map(Number);
    adj[a].push([b, c]);
  }
  const [src, dst] = lines[m + 2].trim().split(' ').map(Number);
  const dist = new Array(n + 1).fill(Infinity);
  dist[src] = 0;
  const heap = [[0, src]];
  while (heap.length) {
    heap.sort((a, b) => a[0] - b[0]);
    const [d, u] = heap.shift();
    if (d > dist[u]) continue;
    for (const [v, c] of adj[u]) {
      if (dist[u] + c < dist[v]) { dist[v] = dist[u] + c; heap.push([dist[v], v]); }
    }
  }
  return String(dist[dst]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11404,
    title: '플로이드',
    tag: 'floyd-warshall',
    code: `// https://www.acmicpc.net/problem/11404
// 플로이드
//
// 모든 도시 쌍 간의 최단 경로를 플로이드-워셜 알고리즘으로 구한다.
// dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) for all k.
// 도달 불가능하면 0 출력.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const m = parseInt(lines[1].trim(), 10);
  const INF = 1e9;
  const dist = Array.from({ length: n + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === j ? 0 : INF))
  );
  for (let i = 2; i <= m + 1; i++) {
    const [a, b, c] = lines[i].trim().split(' ').map(Number);
    dist[a][b] = Math.min(dist[a][b], c);
  }
  for (let k = 1; k <= n; k++)
    for (let i = 1; i <= n; i++)
      for (let j = 1; j <= n; j++)
        dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
  const result = [];
  for (let i = 1; i <= n; i++) {
    result.push(dist[i].slice(1).map(v => v === INF ? 0 : v).join(' '));
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1707,
    title: '이분 그래프',
    tag: 'graph',
    code: `// https://www.acmicpc.net/problem/1707
// 이분 그래프
//
// 그래프가 이분 그래프인지 판별하는 문제.
// BFS/DFS로 2-coloring을 시도해 인접한 두 노드가 같은 색이면 NO.

function solve(lines) {
  let idx = 0;
  const k = parseInt(lines[idx++].trim(), 10);
  const result = [];
  for (let t = 0; t < k; t++) {
    const [v, e] = lines[idx++].trim().split(' ').map(Number);
    const adj = Array.from({ length: v + 1 }, () => []);
    for (let i = 0; i < e; i++) {
      const [a, b] = lines[idx++].trim().split(' ').map(Number);
      adj[a].push(b); adj[b].push(a);
    }
    const color = new Array(v + 1).fill(-1);
    let ok = true;
    for (let start = 1; start <= v && ok; start++) {
      if (color[start] !== -1) continue;
      color[start] = 0;
      const q = [start];
      let qi = 0;
      while (qi < q.length && ok) {
        const cur = q[qi++];
        for (const next of adj[cur]) {
          if (color[next] === -1) { color[next] = 1 - color[cur]; q.push(next); }
          else if (color[next] === color[cur]) ok = false;
        }
      }
    }
    result.push(ok ? 'YES' : 'NO');
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2252,
    title: '줄 세우기',
    tag: 'topological-sort',
    code: `// https://www.acmicpc.net/problem/2252
// 줄 세우기
//
// 위상 정렬 문제. 일부 학생 간 순서 관계가 주어질 때 올바른 줄 순서를 출력.
// 진입 차수 0인 노드를 큐에 넣고 순서대로 처리한다.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const adj = Array.from({ length: n + 1 }, () => []);
  const indegree = new Array(n + 1).fill(0);
  for (let i = 1; i <= m; i++) {
    const [a, b] = lines[i].trim().split(' ').map(Number);
    adj[a].push(b);
    indegree[b]++;
  }
  const q = [];
  for (let i = 1; i <= n; i++) if (indegree[i] === 0) q.push(i);
  const result = [];
  let qi = 0;
  while (qi < q.length) {
    const cur = q[qi++];
    result.push(cur);
    for (const next of adj[cur]) {
      indegree[next]--;
      if (indegree[next] === 0) q.push(next);
    }
  }
  return result.join(' ');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1005,
    title: 'ACM Craft',
    tag: 'topological-sort',
    code: `// https://www.acmicpc.net/problem/1005
// ACM Craft
//
// 건물 건설 순서에 따른 최소 완료 시간을 구하는 위상 정렬 + DP 문제.
// dp[v] = max(dp[선행 건물들]) + cost[v]

function solve(lines) {
  let idx = 0;
  const t = parseInt(lines[idx++].trim(), 10);
  const result = [];
  for (let tc = 0; tc < t; tc++) {
    const [n, k] = lines[idx++].trim().split(' ').map(Number);
    const cost = [0, ...lines[idx++].trim().split(' ').map(Number)];
    const adj = Array.from({ length: n + 1 }, () => []);
    const indegree = new Array(n + 1).fill(0);
    for (let i = 0; i < k; i++) {
      const [a, b] = lines[idx++].trim().split(' ').map(Number);
      adj[a].push(b); indegree[b]++;
    }
    const target = parseInt(lines[idx++].trim(), 10);
    const dp = [...cost];
    const q = [];
    for (let i = 1; i <= n; i++) if (indegree[i] === 0) q.push(i);
    let qi = 0;
    while (qi < q.length) {
      const cur = q[qi++];
      for (const next of adj[cur]) {
        dp[next] = Math.max(dp[next], dp[cur] + cost[next]);
        if (--indegree[next] === 0) q.push(next);
      }
    }
    result.push(dp[target]);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1991,
    title: '트리 순회',
    tag: 'tree',
    code: `// https://www.acmicpc.net/problem/1991
// 트리 순회
//
// 이진 트리의 전위, 중위, 후위 순회 결과를 출력한다.
// 재귀로 각 순회를 구현한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const left = {}, right = {};
  for (let i = 1; i <= n; i++) {
    const parts = lines[i].trim().split(' ');
    left[parts[0]] = parts[1] === '.' ? null : parts[1];
    right[parts[0]] = parts[2] === '.' ? null : parts[2];
  }
  const pre = [], mid = [], post = [];
  function traverse(node) {
    if (!node) return;
    pre.push(node);
    traverse(left[node]);
    mid.push(node);
    traverse(right[node]);
    post.push(node);
  }
  traverse('A');
  return [pre.join(''), mid.join(''), post.join('')].join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11279,
    title: '최대 힙',
    tag: 'heap',
    code: `// https://www.acmicpc.net/problem/11279
// 최대 힙
//
// 최대 힙 자료구조 구현: 배열을 이용한 최대 힙.
// 삽입/삭제 연산을 직접 구현한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const heap = [];

  function push(val) {
    heap.push(val);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] >= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  }

  function pop() {
    if (!heap.length) return 0;
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let max = i, l = 2*i+1, r = 2*i+2;
        if (l < heap.length && heap[l] > heap[max]) max = l;
        if (r < heap.length && heap[r] > heap[max]) max = r;
        if (max === i) break;
        [heap[max], heap[i]] = [heap[i], heap[max]];
        i = max;
      }
    }
    return top;
  }

  const result = [];
  for (let i = 1; i <= n; i++) {
    const x = parseInt(lines[i].trim(), 10);
    if (x === 0) result.push(pop());
    else push(x);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1927,
    title: '최소 힙',
    tag: 'heap',
    code: `// https://www.acmicpc.net/problem/1927
// 최소 힙
//
// 최소 힙 구현 문제. 0 입력 시 최솟값 출력(없으면 0), 양수 입력 시 삽입.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const heap = [];

  function push(val) {
    heap.push(val);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] <= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  }

  function pop() {
    if (!heap.length) return 0;
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let min = i, l = 2*i+1, r = 2*i+2;
        if (l < heap.length && heap[l] < heap[min]) min = l;
        if (r < heap.length && heap[r] < heap[min]) min = r;
        if (min === i) break;
        [heap[min], heap[i]] = [heap[i], heap[min]];
        i = min;
      }
    }
    return top;
  }

  const result = [];
  for (let i = 1; i <= n; i++) {
    const x = parseInt(lines[i].trim(), 10);
    if (x === 0) result.push(pop());
    else push(x);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 10866,
    title: '덱',
    tag: 'deque',
    code: `// https://www.acmicpc.net/problem/10866
// 덱
//
// 덱(Double-Ended Queue) 자료구조 구현 문제.
// push_front/push_back/pop_front/pop_back/size/empty/front/back 연산 처리.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const deque = [];
  const result = [];
  for (let i = 1; i <= n; i++) {
    const parts = lines[i].trim().split(' ');
    const cmd = parts[0];
    if (cmd === 'push_front') deque.unshift(parseInt(parts[1], 10));
    else if (cmd === 'push_back') deque.push(parseInt(parts[1], 10));
    else if (cmd === 'pop_front') result.push(deque.length ? deque.shift() : -1);
    else if (cmd === 'pop_back') result.push(deque.length ? deque.pop() : -1);
    else if (cmd === 'size') result.push(deque.length);
    else if (cmd === 'empty') result.push(deque.length ? 0 : 1);
    else if (cmd === 'front') result.push(deque.length ? deque[0] : -1);
    else if (cmd === 'back') result.push(deque.length ? deque[deque.length - 1] : -1);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1406,
    title: '에디터',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/1406
// 에디터
//
// 커서를 기준으로 왼쪽/오른쪽 스택으로 나눠 에디터 연산을 O(1)에 처리.
// L: 커서 왼이동, D: 커서 오른이동, B: 커서 왼 문자 삭제, P: 커서 왼에 문자 추가.

function solve(lines) {
  const str = lines[0].trim().split('');
  const left = str;
  const right = [];
  const n = parseInt(lines[1].trim(), 10);
  for (let i = 2; i <= n + 1; i++) {
    const cmd = lines[i].trim();
    if (cmd[0] === 'L') { if (left.length) right.push(left.pop()); }
    else if (cmd[0] === 'D') { if (right.length) left.push(right.pop()); }
    else if (cmd[0] === 'B') { if (left.length) left.pop(); }
    else { left.push(cmd[2]); }
  }
  return [...left, ...right.reverse()].join('');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 17298,
    title: '오큰수',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/17298
// 오큰수
//
// 각 원소의 오른쪽에서 처음 나타나는 더 큰 수(오큰수)를 구한다.
// 스택에 인덱스를 저장하고, 현재 값이 스택 top보다 크면 오큰수 결정.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = lines[1].trim().split(' ').map(Number);
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && arr[stack[stack.length - 1]] < arr[i]) {
      result[stack.pop()] = arr[i];
    }
    stack.push(i);
  }
  return result.join(' ');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 17299,
    title: '오등큰수',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/17299
// 오등큰수
//
// 각 원소보다 등장 횟수가 많은 수 중 오른쪽에서 처음 나타나는 수를 구한다.
// 먼저 등장 횟수를 셈한 후, 오큰수 풀이와 동일하게 스택으로 처리.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = lines[1].trim().split(' ').map(Number);
  const freq = {};
  for (const x of arr) freq[x] = (freq[x] || 0) + 1;
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && freq[arr[stack[stack.length - 1]]] < freq[arr[i]]) {
      result[stack.pop()] = arr[i];
    }
    stack.push(i);
  }
  return result.join(' ');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2493,
    title: '탑',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/2493
// 탑
//
// 각 탑이 발사한 레이저를 수신하는 탑의 번호를 구한다.
// 왼쪽부터 처리: 스택에 (높이, 번호) 저장, 현재 탑보다 작은 탑은 모두 pop.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = lines[1].trim().split(' ').map(Number);
  const result = new Array(n).fill(0);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && stack[stack.length - 1][0] < arr[i]) stack.pop();
    result[i] = stack.length ? stack[stack.length - 1][1] : 0;
    stack.push([arr[i], i + 1]);
  }
  return result.join(' ');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 6549,
    title: '히스토그램에서 가장 큰 직사각형',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/6549
// 히스토그램에서 가장 큰 직사각형
//
// 스택을 사용해 O(n)으로 히스토그램 내 최대 직사각형 넓이를 구한다.
// 스택에 인덱스 저장, 현재 높이가 작아지면 넓이 계산.

function solve(lines) {
  const result = [];
  for (const line of lines) {
    const parts = line.trim().split(' ').map(Number);
    if (parts[0] === 0) break;
    const n = parts[0];
    const h = parts.slice(1);
    const stack = [];
    let maxArea = 0n;
    for (let i = 0; i <= n; i++) {
      const cur = i < n ? h[i] : 0;
      while (stack.length && h[stack[stack.length - 1]] > cur) {
        const height = BigInt(h[stack.pop()]);
        const width = BigInt(stack.length ? i - stack[stack.length - 1] - 1 : i);
        maxArea = maxArea > height * width ? maxArea : height * width;
      }
      stack.push(i);
    }
    result.push(String(maxArea));
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1744,
    title: '수 묶기',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/1744
// 수 묶기
//
// 수열에서 두 수를 묶어(곱해) 합을 최대로 만드는 그리디 문제.
// 양수는 큰 것끼리, 음수는 작은 것끼리 짝지어 곱한다.
// 1은 곱하면 오히려 손해이므로 그대로 더한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = [];
  for (let i = 1; i <= n; i++) arr.push(parseInt(lines[i].trim(), 10));
  const pos = arr.filter(x => x > 1).sort((a, b) => b - a);
  const neg = arr.filter(x => x < 0).sort((a, b) => a - b);
  const ones = arr.filter(x => x === 1).length;
  const zeros = arr.filter(x => x === 0).length;
  let sum = 0;
  for (let i = 0; i + 1 < pos.length; i += 2) sum += pos[i] * pos[i + 1];
  if (pos.length % 2) sum += pos[pos.length - 1];
  for (let i = 0; i + 1 < neg.length; i += 2) sum += neg[i] * neg[i + 1];
  if (neg.length % 2) sum += zeros > 0 ? 0 : neg[neg.length - 1];
  sum += ones;
  return String(sum);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11399,
    title: 'ATM',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/11399
// ATM
//
// 각 사람이 돈을 인출하기까지 기다리는 시간의 합을 최소화하는 문제.
// 처리 시간이 짧은 사람부터 줄 서면 된다 (그리디).
// 정렬 후 누적합의 합을 계산한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = lines[1].trim().split(' ').map(Number).sort((a, b) => a - b);
  let sum = 0, acc = 0;
  for (const t of arr) { acc += t; sum += acc; }
  return String(sum);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1026,
    title: '보물',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/1026
// 보물
//
// A[i]*B[S(i)]의 합을 최소화하는 문제. B 배열은 변경 불가.
// A는 오름차순, B는 내림차순 정렬 후 대응시키면 최소.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const a = lines[1].trim().split(' ').map(Number).sort((x, y) => x - y);
  const b = lines[2].trim().split(' ').map(Number).sort((x, y) => y - x);
  let sum = 0;
  for (let i = 0; i < n; i++) sum += a[i] * b[i];
  return String(sum);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1946,
    title: '신입 사원',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/1946
// 신입 사원
//
// 서류 성적으로 정렬 후, 면접 성적이 현재까지의 최소보다 작은 경우만 채용.
// 서류를 기준으로 정렬하면 뒤에 오는 사람이 채용되려면 면접이 더 좋아야 한다.

function solve(lines) {
  let idx = 0;
  const t = parseInt(lines[idx++].trim(), 10);
  const result = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(lines[idx++].trim(), 10);
    const arr = [];
    for (let i = 0; i < n; i++) {
      arr.push(lines[idx++].trim().split(' ').map(Number));
    }
    arr.sort((a, b) => a[0] - b[0]);
    let minInterview = arr[0][1], count = 1;
    for (let i = 1; i < n; i++) {
      if (arr[i][1] < minInterview) { minInterview = arr[i][1]; count++; }
    }
    result.push(count);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2217,
    title: '로프',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/2217
// 로프
//
// k개의 로프를 사용할 때 들 수 있는 최대 중량.
// 내림차순 정렬 후 k번째 로프의 최대 하중 * k가 k개 사용 시 최대 중량.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const ropes = [];
  for (let i = 1; i <= n; i++) ropes.push(parseInt(lines[i].trim(), 10));
  ropes.sort((a, b) => b - a);
  let ans = 0;
  for (let i = 0; i < n; i++) ans = Math.max(ans, ropes[i] * (i + 1));
  return String(ans);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2138,
    title: '전구와 스위치',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/2138
// 전구와 스위치
//
// N개의 스위치로 N개의 전구 상태를 목표 상태로 바꾸는 최소 조작 횟수.
// 첫 번째 스위치를 누르는/안 누르는 두 경우를 각각 시뮬레이션해 최소값 반환.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const src = lines[1].trim().split('').map(Number);
  const tgt = lines[2].trim().split('').map(Number);

  function simulate(arr, pressFirst) {
    const a = [...arr];
    let cnt = 0;
    if (pressFirst) {
      a[0] ^= 1; a[1] ^= 1; cnt++;
    }
    for (let i = 1; i < n; i++) {
      if (a[i - 1] !== tgt[i - 1]) {
        a[i - 1] ^= 1; a[i] ^= 1;
        if (i + 1 < n) a[i + 1] ^= 1;
        cnt++;
      }
    }
    for (let i = 0; i < n; i++) if (a[i] !== tgt[i]) return Infinity;
    return cnt;
  }

  const ans = Math.min(simulate(src, false), simulate(src, true));
  return ans === Infinity ? '-1' : String(ans);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1715,
    title: '카드 정렬하기',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/1715
// 카드 정렬하기
//
// 카드 묶음을 합칠 때 최소 비교 횟수를 구하는 문제.
// 허프만 코딩과 동일: 항상 가장 작은 두 묶음을 먼저 합친다 (최소 힙 활용).

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const heap = [];
  for (let i = 1; i <= n; i++) heap.push(parseInt(lines[i].trim(), 10));

  function push(val) {
    heap.push(val);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] <= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]]; i = p;
    }
  }

  function pop() {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let m = i, l = 2*i+1, r = 2*i+2;
        if (l < heap.length && heap[l] < heap[m]) m = l;
        if (r < heap.length && heap[r] < heap[m]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]]; i = m;
      }
    }
    return top;
  }

  // rebuild min-heap from initial array
  for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {
    let idx = i;
    while (true) {
      let m = idx, l = 2*idx+1, r = 2*idx+2;
      if (l < heap.length && heap[l] < heap[m]) m = l;
      if (r < heap.length && heap[r] < heap[m]) m = r;
      if (m === idx) break;
      [heap[m], heap[idx]] = [heap[idx], heap[m]]; idx = m;
    }
  }

  let total = 0;
  while (heap.length > 1) {
    const a = pop(), b = pop();
    total += a + b;
    push(a + b);
  }
  return String(total);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1976,
    title: '여행 가자',
    tag: 'union-find',
    code: `// https://www.acmicpc.net/problem/1976
// 여행 가자
//
// 여행 경로의 도시들이 모두 연결되어 있는지 확인하는 유니온-파인드 문제.
// 모든 경로 도시의 루트가 같으면 YES.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const m = parseInt(lines[1].trim(), 10);
  const parent = Array.from({ length: n + 1 }, (_, i) => i);

  function find(x) { return parent[x] === x ? x : (parent[x] = find(parent[x])); }
  function union(a, b) { parent[find(a)] = find(b); }

  for (let i = 0; i < n; i++) {
    const row = lines[2 + i].trim().split(' ').map(Number);
    for (let j = 0; j < n; j++) if (row[j] === 1) union(i + 1, j + 1);
  }

  const plan = lines[2 + n].trim().split(' ').map(Number);
  const root = find(plan[0]);
  for (let i = 1; i < m; i++) if (find(plan[i]) !== root) return 'NO';
  return 'YES';
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 4195,
    title: '친구 네트워크',
    tag: 'union-find',
    code: `// https://www.acmicpc.net/problem/4195
// 친구 네트워크
//
// 친구 관계가 추가될 때마다 해당 집합의 크기를 출력하는 유니온-파인드 문제.
// 이름을 정수로 매핑하고 union 시 크기를 갱신한다.

function solve(lines) {
  let idx = 0;
  const t = parseInt(lines[idx++].trim(), 10);
  const result = [];
  for (let tc = 0; tc < t; tc++) {
    const f = parseInt(lines[idx++].trim(), 10);
    const parent = {}, size = {};
    function find(x) {
      if (!parent[x]) { parent[x] = x; size[x] = 1; }
      if (parent[x] === x) return x;
      parent[x] = find(parent[x]);
      return parent[x];
    }
    function union(a, b) {
      find(a); find(b);
      const ra = find(a), rb = find(b);
      if (ra === rb) return size[ra];
      parent[ra] = rb;
      size[rb] += size[ra];
      return size[rb];
    }
    for (let i = 0; i < f; i++) {
      const [a, b] = lines[idx++].trim().split(' ');
      result.push(union(a, b));
    }
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1717,
    title: '집합의 표현',
    tag: 'union-find',
    code: `// https://www.acmicpc.net/problem/1717
// 집합의 표현
//
// 초기에 {0}, {1}, ..., {n} 집합이 있고, 합집합/같은 집합 여부 판별.
// 유니온-파인드 자료구조를 사용한다.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const parent = Array.from({ length: n + 1 }, (_, i) => i);

  function find(x) { return parent[x] === x ? x : (parent[x] = find(parent[x])); }
  function union(a, b) { parent[find(a)] = find(b); }

  const result = [];
  for (let i = 1; i <= m; i++) {
    const [op, a, b] = lines[i].trim().split(' ').map(Number);
    if (op === 0) union(a, b);
    else result.push(find(a) === find(b) ? 'YES' : 'NO');
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1987,
    title: '알파벳',
    tag: 'backtracking',
    code: `// https://www.acmicpc.net/problem/1987
// 알파벳
//
// R×C 격자를 이동하며 같은 알파벳 없이 최대한 멀리 이동하는 거리.
// 백트래킹으로 방문한 알파벳 집합(비트마스크)을 추적하며 DFS.

function solve(lines) {
  const [r, c] = lines[0].trim().split(' ').map(Number);
  const grid = [];
  for (let i = 1; i <= r; i++) grid.push(lines[i].trim());
  let ans = 0;
  const dr = [-1, 1, 0, 0], dc = [0, 0, -1, 1];

  function dfs(row, col, visited, cnt) {
    ans = Math.max(ans, cnt);
    for (let d = 0; d < 4; d++) {
      const nr = row + dr[d], nc = col + dc[d];
      if (nr < 0 || nr >= r || nc < 0 || nc >= c) continue;
      const bit = 1 << (grid[nr].charCodeAt(nc) - 65);
      if (visited & bit) continue;
      dfs(nr, nc, visited | bit, cnt + 1);
    }
  }

  const start = 1 << (grid[0].charCodeAt(0) - 65);
  dfs(0, 0, start, 1);
  return String(ans);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 9663,
    title: 'N-Queen',
    tag: 'backtracking',
    code: `// https://www.acmicpc.net/problem/9663
// N-Queen
//
// N×N 체스판에 N개의 퀸을 서로 공격하지 않게 배치하는 경우의 수.
// 각 행에 하나씩 퀸을 배치하고, 열/대각선 충돌을 체크하며 백트래킹.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const col = new Array(n).fill(false);
  const diag1 = new Array(2 * n).fill(false);
  const diag2 = new Array(2 * n).fill(false);
  let count = 0;

  function bt(row) {
    if (row === n) { count++; return; }
    for (let c = 0; c < n; c++) {
      if (col[c] || diag1[row - c + n] || diag2[row + c]) continue;
      col[c] = diag1[row - c + n] = diag2[row + c] = true;
      bt(row + 1);
      col[c] = diag1[row - c + n] = diag2[row + c] = false;
    }
  }

  bt(0);
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 15649,
    title: 'N과 M (1)',
    tag: 'backtracking',
    code: `// https://www.acmicpc.net/problem/15649
// N과 M (1)
//
// 1부터 N까지 중 M개를 선택하는 순열을 모두 출력한다.
// 백트래킹으로 선택 여부를 추적하며 순서 있는 수열을 나열.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const result = [];
  const chosen = [], used = new Array(n + 1).fill(false);

  function bt() {
    if (chosen.length === m) { result.push(chosen.join(' ')); return; }
    for (let i = 1; i <= n; i++) {
      if (used[i]) continue;
      used[i] = true; chosen.push(i);
      bt();
      used[i] = false; chosen.pop();
    }
  }

  bt();
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 15650,
    title: 'N과 M (2)',
    tag: 'backtracking',
    code: `// https://www.acmicpc.net/problem/15650
// N과 M (2)
//
// 1부터 N까지 중 M개를 선택하는 조합을 모두 출력한다.
// 백트래킹으로 start 인덱스를 관리하여 오름차순 조합을 나열.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const result = [], chosen = [];

  function bt(start) {
    if (chosen.length === m) { result.push(chosen.join(' ')); return; }
    for (let i = start; i <= n; i++) {
      chosen.push(i);
      bt(i + 1);
      chosen.pop();
    }
  }

  bt(1);
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 15651,
    title: 'N과 M (3)',
    tag: 'backtracking',
    code: `// https://www.acmicpc.net/problem/15651
// N과 M (3)
//
// 1부터 N까지 중 M개를 선택하는 순열(중복 허용)을 모두 출력한다.
// 같은 수를 여러 번 선택할 수 있으므로 used 배열 불필요.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const result = [], chosen = [];

  function bt() {
    if (chosen.length === m) { result.push(chosen.join(' ')); return; }
    for (let i = 1; i <= n; i++) {
      chosen.push(i);
      bt();
      chosen.pop();
    }
  }

  bt();
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 15652,
    title: 'N과 M (4)',
    tag: 'backtracking',
    code: `// https://www.acmicpc.net/problem/15652
// N과 M (4)
//
// 1부터 N까지 중 M개를 선택하는 비내림차순 수열(중복 허용)을 모두 출력.
// 같은 수를 여러 번 사용할 수 있으며 오름차순 유지.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const result = [], chosen = [];

  function bt(start) {
    if (chosen.length === m) { result.push(chosen.join(' ')); return; }
    for (let i = start; i <= n; i++) {
      chosen.push(i);
      bt(i);
      chosen.pop();
    }
  }

  bt(1);
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1182,
    title: '부분수열의 합',
    tag: 'backtracking',
    code: `// https://www.acmicpc.net/problem/1182
// 부분수열의 합
//
// 크기가 양수인 부분수열 중 합이 S인 경우의 수를 구한다.
// 백트래킹으로 각 원소를 포함/제외하며 합을 계산.

function solve(lines) {
  const [n, s] = lines[0].trim().split(' ').map(Number);
  const arr = lines[1].trim().split(' ').map(Number);
  let count = 0;

  function bt(idx, sum) {
    if (idx === n) { if (sum === s) count++; return; }
    bt(idx + 1, sum + arr[idx]);
    bt(idx + 1, sum);
  }

  bt(0, 0);
  if (s === 0) count--;
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2580,
    title: '스도쿠',
    tag: 'backtracking',
    code: `// https://www.acmicpc.net/problem/2580
// 스도쿠
//
// 9×9 스도쿠 판을 완성하는 백트래킹 문제.
// 행, 열, 3×3 박스에 사용된 숫자를 체크하며 빈칸을 채운다.

function solve(lines) {
  const board = [];
  for (let i = 0; i < 9; i++) board.push(lines[i].trim().split(' ').map(Number));
  const blanks = [];
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if (board[i][j] === 0) blanks.push([i, j]);

  function isValid(r, c, v) {
    for (let i = 0; i < 9; i++) if (board[r][i] === v || board[i][c] === v) return false;
    const br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (board[br+i][bc+j] === v) return false;
    return true;
  }

  function bt(idx) {
    if (idx === blanks.length) return true;
    const [r, c] = blanks[idx];
    for (let v = 1; v <= 9; v++) {
      if (isValid(r, c, v)) {
        board[r][c] = v;
        if (bt(idx + 1)) return true;
        board[r][c] = 0;
      }
    }
    return false;
  }

  bt(0);
  return board.map(row => row.join(' ')).join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1890,
    title: '점프',
    tag: 'dp-grid',
    code: `// https://www.acmicpc.net/problem/1890
// 점프 (격자 DP)
//
// (0,0)에서 (N-1,N-1)까지 도달하는 경로의 수를 구한다.
// 각 칸 값만큼 오른쪽/아래로 점프. BigInt로 큰 수 처리.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const g = [];
  for (let i = 0; i < n; i++) g.push(lines[i + 1].trim().split(' ').map(Number));
  const dp = Array.from({ length: n }, () => new Array(n).fill(0n));
  dp[0][0] = 1n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    if (!dp[i][j] || (i === n-1 && j === n-1)) continue;
    const v = g[i][j];
    if (i + v < n) dp[i+v][j] += dp[i][j];
    if (j + v < n) dp[i][j+v] += dp[i][j];
  }
  return String(dp[n-1][n-1]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1865,
    title: '웜홀',
    tag: 'bellman-ford',
    code: `// https://www.acmicpc.net/problem/1865
// 웜홀
//
// 음수 간선(웜홀)이 있는 그래프에서 음수 사이클이 있는지 판별.
// 벨만-포드로 N-1번 완화 후 N번째 완화 가능하면 음수 사이클 존재.

function solve(lines) {
  let idx = 0;
  const tc = parseInt(lines[idx++].trim(), 10);
  const result = [];
  for (let t = 0; t < tc; t++) {
    const [n, m, w] = lines[idx++].trim().split(' ').map(Number);
    const edges = [];
    for (let i = 0; i < m; i++) {
      const [s, e, d] = lines[idx++].trim().split(' ').map(Number);
      edges.push([s, e, d]);
      edges.push([e, s, d]);
    }
    for (let i = 0; i < w; i++) {
      const [s, e, d] = lines[idx++].trim().split(' ').map(Number);
      edges.push([s, e, -d]);
    }
    const dist = new Array(n + 1).fill(Infinity);
    dist[1] = 0;
    let hasNegCycle = false;
    for (let i = 0; i < n; i++) {
      for (const [a, b, c] of edges) {
        if (dist[a] !== Infinity && dist[a] + c < dist[b]) {
          dist[b] = dist[a] + c;
          if (i === n - 1) hasNegCycle = true;
        }
      }
    }
    result.push(hasNegCycle ? 'YES' : 'NO');
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11779,
    title: '최소비용 구하기 2',
    tag: 'dijkstra',
    code: `// https://www.acmicpc.net/problem/11779
// 최소비용 구하기 2
//
// 최단 경로와 경로를 함께 출력하는 다익스트라 문제.
// 이전 노드(prev)를 기록하여 경로를 역추적한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const m = parseInt(lines[1].trim(), 10);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 2; i <= m + 1; i++) {
    const [a, b, c] = lines[i].trim().split(' ').map(Number);
    adj[a].push([b, c]);
  }
  const [src, dst] = lines[m + 2].trim().split(' ').map(Number);
  const dist = new Array(n + 1).fill(Infinity);
  const prev = new Array(n + 1).fill(-1);
  dist[src] = 0;
  const heap = [[0, src]];
  while (heap.length) {
    heap.sort((a, b) => a[0] - b[0]);
    const [d, u] = heap.shift();
    if (d > dist[u]) continue;
    for (const [v, c] of adj[u]) {
      if (dist[u] + c < dist[v]) {
        dist[v] = dist[u] + c; prev[v] = u; heap.push([dist[v], v]);
      }
    }
  }
  const path = [];
  for (let cur = dst; cur !== -1; cur = prev[cur]) path.push(cur);
  path.reverse();
  return dist[dst] + '\\n' + path.length + '\\n' + path.join(' ');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 10986,
    title: '나머지 합',
    tag: 'prefix-sum',
    code: `// https://www.acmicpc.net/problem/10986
// 나머지 합
//
// 구간 합이 M으로 나누어 떨어지는 (i,j) 쌍의 수를 구한다.
// prefix[j] - prefix[i-1] ≡ 0 (mod M) → 같은 나머지를 가진 쌍의 조합 수.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const arr = lines[1].trim().split(' ').map(Number);
  const cnt = new Array(m).fill(0);
  cnt[0] = 1;
  let prefix = 0, ans = 0n;
  for (const x of arr) {
    prefix = (prefix + x) % m;
    ans += BigInt(cnt[prefix]);
    cnt[prefix]++;
  }
  return String(ans);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11660,
    title: '구간 합 구하기 5',
    tag: 'prefix-sum',
    code: `// https://www.acmicpc.net/problem/11660
// 구간 합 구하기 5
//
// 2차원 배열에서 (r1,c1)~(r2,c2) 직사각형 구간 합을 쿼리마다 O(1)에 구한다.
// prefix[i][j] = prefix[i-1][j] + prefix[i][j-1] - prefix[i-1][j-1] + arr[i][j]

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const pre = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    const row = lines[i].trim().split(' ').map(Number);
    for (let j = 1; j <= n; j++) {
      pre[i][j] = pre[i-1][j] + pre[i][j-1] - pre[i-1][j-1] + row[j-1];
    }
  }
  const result = [];
  for (let q = 0; q < m; q++) {
    const [r1, c1, r2, c2] = lines[n + 1 + q].trim().split(' ').map(Number);
    result.push(pre[r2][c2] - pre[r1-1][c2] - pre[r2][c1-1] + pre[r1-1][c1-1]);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2042,
    title: '구간 합 구하기',
    tag: 'segment-tree',
    code: `// https://www.acmicpc.net/problem/2042
// 구간 합 구하기 (세그먼트 트리)
//
// 수를 변경하고 특정 구간의 합을 구하는 세그먼트 트리 문제.
// 업데이트 O(log N), 쿼리 O(log N).

function solve(lines) {
  const [n, m, k] = lines[0].trim().split(' ').map(Number);
  const size = 1 << Math.ceil(Math.log2(n));
  const tree = new Array(size * 2).fill(0n);
  for (let i = 0; i < n; i++) tree[size + i] = BigInt(lines[i + 1].trim());
  for (let i = size - 1; i >= 1; i--) tree[i] = tree[2*i] + tree[2*i+1];

  function update(idx, val) {
    idx += size - 1;
    tree[idx] = val;
    for (idx >>= 1; idx >= 1; idx >>= 1) tree[idx] = tree[2*idx] + tree[2*idx+1];
  }

  function query(l, r) {
    let res = 0n;
    for (l += size - 1, r += size; l < r; l >>= 1, r >>= 1) {
      if (l & 1) res += tree[l++];
      if (r & 1) res += tree[--r];
    }
    return res;
  }

  const result = [];
  for (let i = n + 1; i <= n + m + k; i++) {
    const parts = lines[i].trim().split(' ');
    const a = parseInt(parts[0], 10);
    if (a === 1) update(parseInt(parts[1], 10), BigInt(parts[2]));
    else result.push(String(query(parseInt(parts[1], 10), parseInt(parts[2], 10))));
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1725,
    title: '히스토그램',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/1725
// 히스토그램
//
// 히스토그램에서 가장 넓은 직사각형의 넓이를 구하는 문제.
// 스택을 사용한 O(N) 풀이.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const h = [];
  for (let i = 1; i <= n; i++) h.push(parseInt(lines[i].trim(), 10));
  h.push(0);
  const stack = [];
  let maxArea = 0;
  for (let i = 0; i <= n; i++) {
    while (stack.length && h[stack[stack.length - 1]] > h[i]) {
      const height = h[stack.pop()];
      const width = stack.length ? i - stack[stack.length - 1] - 1 : i;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }
  return String(maxArea);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2630,
    title: '색종이 만들기',
    tag: 'divide-and-conquer',
    code: `// https://www.acmicpc.net/problem/2630
// 색종이 만들기
//
// N×N 종이를 같은 색이 아니면 4등분하는 분할 정복 문제.
// 재귀적으로 각 사분면을 처리하여 흰색/파란색 종이 수를 센다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const grid = [];
  for (let i = 1; i <= n; i++) grid.push(lines[i].trim().split(' ').map(Number));
  let white = 0, blue = 0;

  function cut(r, c, size) {
    const first = grid[r][c];
    for (let i = r; i < r + size; i++)
      for (let j = c; j < c + size; j++)
        if (grid[i][j] !== first) {
          const half = size >> 1;
          cut(r, c, half); cut(r, c + half, half);
          cut(r + half, c, half); cut(r + half, c + half, half);
          return;
        }
    if (first === 0) white++; else blue++;
  }

  cut(0, 0, n);
  return white + '\\n' + blue;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1780,
    title: '종이의 개수',
    tag: 'divide-and-conquer',
    code: `// https://www.acmicpc.net/problem/1780
// 종이의 개수
//
// N×N 종이를 같은 수가 아니면 9등분하는 분할 정복 문제.
// -1, 0, 1로 채워진 종이에서 각각의 종이 수를 센다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const grid = [];
  for (let i = 1; i <= n; i++) grid.push(lines[i].trim().split(' ').map(Number));
  const cnt = [0, 0, 0];

  function cut(r, c, size) {
    const first = grid[r][c];
    for (let i = r; i < r + size; i++)
      for (let j = c; j < c + size; j++)
        if (grid[i][j] !== first) {
          const t = size / 3;
          for (let dr = 0; dr < 3; dr++)
            for (let dc = 0; dc < 3; dc++)
              cut(r + dr * t, c + dc * t, t);
          return;
        }
    cnt[first + 1]++;
  }

  cut(0, 0, n);
  return cnt.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1167,
    title: '트리의 지름',
    tag: 'tree',
    code: `// https://www.acmicpc.net/problem/1167
// 트리의 지름
//
// 트리에서 임의의 두 노드 사이의 최대 거리(지름)를 구한다.
// 1) 임의 노드에서 BFS/DFS → 가장 먼 노드 u 찾기.
// 2) u에서 BFS/DFS → 가장 먼 거리가 지름.

function solve(lines) {
  const v = parseInt(lines[0].trim(), 10);
  const adj = Array.from({ length: v + 1 }, () => []);
  for (let i = 1; i <= v; i++) {
    const parts = lines[i].trim().split(' ').map(Number);
    for (let j = 1; j + 1 < parts.length; j += 2) {
      adj[parts[0]].push([parts[j], parts[j + 1]]);
    }
  }

  function bfs(start) {
    const dist = new Array(v + 1).fill(-1);
    dist[start] = 0;
    const q = [start];
    let qi = 0;
    while (qi < q.length) {
      const cur = q[qi++];
      for (const [next, cost] of adj[cur]) {
        if (dist[next] === -1) { dist[next] = dist[cur] + cost; q.push(next); }
      }
    }
    let far = start;
    for (let i = 1; i <= v; i++) if (dist[i] > dist[far]) far = i;
    return [far, dist[far]];
  }

  const [u] = bfs(1);
  const [, d] = bfs(u);
  return String(d);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11437,
    title: 'LCA',
    tag: 'tree',
    code: `// https://www.acmicpc.net/problem/11437
// LCA (Lowest Common Ancestor)
//
// 두 노드의 최소 공통 조상을 구하는 문제.
// DFS로 각 노드의 깊이와 부모를 구한 뒤, 깊이를 맞추고 하나씩 올리며 LCA 찾기.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 1; i < n; i++) {
    const [a, b] = lines[i].trim().split(' ').map(Number);
    adj[a].push(b); adj[b].push(a);
  }
  const depth = new Array(n + 1).fill(0);
  const parent = new Array(n + 1).fill(0);
  const stack = [[1, 0, 0]];
  while (stack.length) {
    const [cur, par, dep] = stack.pop();
    depth[cur] = dep; parent[cur] = par;
    for (const next of adj[cur]) if (next !== par) stack.push([next, cur, dep + 1]);
  }

  function lca(a, b) {
    while (depth[a] > depth[b]) a = parent[a];
    while (depth[b] > depth[a]) b = parent[b];
    while (a !== b) { a = parent[a]; b = parent[b]; }
    return a;
  }

  const m = parseInt(lines[n].trim(), 10);
  const result = [];
  for (let i = 0; i < m; i++) {
    const [a, b] = lines[n + 1 + i].trim().split(' ').map(Number);
    result.push(lca(a, b));
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11501,
    title: '주식',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/11501
// 주식
//
// 주가 정보가 주어질 때 최대 이익을 구하는 그리디 문제.
// 뒤에서부터 순회하며 최대값을 갱신하고, 현재 값이 최대값보다 작으면 매수.

function solve(lines) {
  let idx = 0;
  const t = parseInt(lines[idx++].trim(), 10);
  const result = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(lines[idx++].trim(), 10);
    const prices = lines[idx++].trim().split(' ').map(Number);
    let maxPrice = 0, profit = 0n;
    for (let i = n - 1; i >= 0; i--) {
      maxPrice = Math.max(maxPrice, prices[i]);
      if (prices[i] < maxPrice) profit += BigInt(maxPrice - prices[i]);
    }
    result.push(String(profit));
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1543,
    title: '문서 검색',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/1543
// 문서 검색
//
// 문서에서 단어가 겹치지 않게 최대 몇 번 등장하는지 세는 문제.
// indexOf로 순차 탐색하여 발견 시 단어 길이만큼 건너뛴다.

function solve(lines) {
  const doc = lines[0];
  const word = lines[1];
  let count = 0, pos = 0;
  while (true) {
    const idx = doc.indexOf(word, pos);
    if (idx === -1) break;
    count++;
    pos = idx + word.length;
  }
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1120,
    title: '문자열',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/1120
// 문자열
//
// 문자열 A, B에서 A를 B의 길이와 같게 만들 때 최소 차이를 구한다.
// B에서 A.length 크기의 창을 슬라이딩하여 최소 불일치 수를 찾는다.

function solve(lines) {
  const [a, b] = lines[0].trim().split(' ');
  let minDiff = a.length;
  for (let i = 0; i <= b.length - a.length; i++) {
    let diff = 0;
    for (let j = 0; j < a.length; j++) if (a[j] !== b[i + j]) diff++;
    minDiff = Math.min(minDiff, diff);
  }
  return String(minDiff);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 9093,
    title: '단어 뒤집기',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/9093
// 단어 뒤집기
//
// 각 단어를 뒤집어 출력하되 단어의 순서는 유지한다.

function solve(lines) {
  const t = parseInt(lines[0].trim(), 10);
  const result = [];
  for (let i = 1; i <= t; i++) {
    result.push(
      lines[i].trim().split(' ').map(w => w.split('').reverse().join('')).join(' ')
    );
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1251,
    title: '단어 나누기',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/1251
// 단어 나누기
//
// 단어를 세 부분으로 나누어 각각 뒤집고 합친 것 중 사전순으로 가장 앞서는 것.
// 두 경계 위치를 완전 탐색.

function solve(lines) {
  const word = lines[0].trim();
  const n = word.length;
  let ans = '';
  for (let i = 1; i < n - 1; i++) {
    for (let j = i + 1; j < n; j++) {
      const a = word.slice(0, i).split('').reverse().join('');
      const b = word.slice(i, j).split('').reverse().join('');
      const c = word.slice(j).split('').reverse().join('');
      const cand = a + b + c;
      if (!ans || cand < ans) ans = cand;
    }
  }
  return ans;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11656,
    title: '접미사 배열',
    tag: 'string',
    code: `// https://www.acmicpc.net/problem/11656
// 접미사 배열
//
// 문자열의 모든 접미사를 사전순으로 정렬하여 출력한다.

function solve(lines) {
  const s = lines[0].trim();
  const suffixes = [];
  for (let i = 0; i < s.length; i++) suffixes.push(s.slice(i));
  suffixes.sort();
  return suffixes.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2910,
    title: '빈도 정렬',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/2910
// 빈도 정렬
//
// 빈도수 내림차순, 같으면 등장 순서 오름차순으로 정렬.
// Map으로 등장 순서와 빈도를 기록한다.

function solve(lines) {
  const [n] = lines[0].trim().split(' ').map(Number);
  const arr = lines[1].trim().split(' ').map(Number);
  const freq = new Map(), order = new Map();
  for (const x of arr) {
    freq.set(x, (freq.get(x) || 0) + 1);
    if (!order.has(x)) order.set(x, order.size);
  }
  const unique = [...new Set(arr)];
  unique.sort((a, b) => freq.get(b) - freq.get(a) || order.get(a) - order.get(b));
  const result = [];
  for (const x of unique) for (let i = 0; i < freq.get(x); i++) result.push(x);
  return result.join(' ');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1431,
    title: '시리얼 번호',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/1431
// 시리얼 번호
//
// 길이 오름차순 → 숫자 합 오름차순 → 사전순으로 시리얼 번호를 정렬한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = [];
  for (let i = 1; i <= n; i++) arr.push(lines[i].trim());

  function digitSum(s) {
    return s.split('').reduce((acc, c) => acc + (c >= '0' && c <= '9' ? parseInt(c, 10) : 0), 0);
  }

  arr.sort((a, b) => {
    if (a.length !== b.length) return a.length - b.length;
    const sa = digitSum(a), sb = digitSum(b);
    if (sa !== sb) return sa - sb;
    return a < b ? -1 : a > b ? 1 : 0;
  });
  return arr.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11650,
    title: '좌표 정렬하기',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/11650
// 좌표 정렬하기
//
// 2차원 좌표를 x 오름차순 → y 오름차순으로 정렬하여 출력한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const pts = [];
  for (let i = 1; i <= n; i++) pts.push(lines[i].trim().split(' ').map(Number));
  pts.sort((a, b) => a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]);
  return pts.map(p => p.join(' ')).join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2108,
    title: '통계학',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/2108
// 통계학
//
// 산술평균, 중앙값, 최빈값, 범위를 구하는 문제.
// 최빈값은 여러 개일 때 두 번째로 작은 값을 출력한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = [];
  for (let i = 1; i <= n; i++) arr.push(parseInt(lines[i].trim(), 10));
  arr.sort((a, b) => a - b);

  const mean = Math.round(arr.reduce((s, x) => s + x, 0) / n);
  const median = arr[Math.floor(n / 2)];

  const freq = new Map();
  for (const x of arr) freq.set(x, (freq.get(x) || 0) + 1);
  const maxFreq = Math.max(...freq.values());
  const modes = [...freq.entries()].filter(([, f]) => f === maxFreq).map(([v]) => v).sort((a, b) => a - b);
  const mode = modes.length > 1 ? modes[1] : modes[0];

  const range = arr[n - 1] - arr[0];
  return [mean, median, mode, range].join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 10814,
    title: '나이순 정렬',
    tag: 'sorting',
    code: `// https://www.acmicpc.net/problem/10814
// 나이순 정렬
//
// 나이 오름차순 → 같은 나이면 가입 순으로 정렬.
// 자바스크립트 sort는 stable하므로 나이만 비교하면 된다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const people = [];
  for (let i = 1; i <= n; i++) people.push(lines[i].trim().split(' '));
  people.sort((a, b) => parseInt(a[0], 10) - parseInt(b[0], 10));
  return people.map(p => p.join(' ')).join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1613,
    title: '역사',
    tag: 'floyd-warshall',
    code: `// https://www.acmicpc.net/problem/1613
// 역사
//
// 역사적 사건들의 선후 관계를 플로이드-워셜로 판단하는 문제.
// reach[i][j] = i 사건이 j 사건보다 앞서면 true.

function solve(lines) {
  const [n, k] = lines[0].trim().split(' ').map(Number);
  const reach = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(false));
  for (let i = 1; i <= k; i++) {
    const [a, b] = lines[i].trim().split(' ').map(Number);
    reach[a][b] = true;
  }
  for (let mid = 1; mid <= n; mid++)
    for (let i = 1; i <= n; i++)
      for (let j = 1; j <= n; j++)
        if (reach[i][mid] && reach[mid][j]) reach[i][j] = true;

  const s = parseInt(lines[k + 1].trim(), 10);
  const result = [];
  for (let q = 0; q < s; q++) {
    const [a, b] = lines[k + 2 + q].trim().split(' ').map(Number);
    if (reach[a][b]) result.push(-1);
    else if (reach[b][a]) result.push(1);
    else result.push(0);
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2638,
    title: '치즈',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/2638
// 치즈
//
// 치즈 외부의 공기가 두 면 이상 맞닿은 치즈가 1시간마다 녹는다.
// 외부 공기를 BFS로 판별하고, 조건 맞는 치즈를 반복 제거.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const grid = [];
  for (let i = 1; i <= n; i++) grid.push(lines[i].trim().split(' ').map(Number));
  const dr = [-1, 1, 0, 0], dc = [0, 0, -1, 1];
  let time = 0;

  while (grid.some(row => row.includes(1))) {
    // BFS from (0,0) to mark outside air
    const outside = Array.from({ length: n }, () => new Array(m).fill(false));
    outside[0][0] = true;
    const q = [[0, 0]];
    let qi = 0;
    while (qi < q.length) {
      const [r, c] = q[qi++];
      for (let d = 0; d < 4; d++) {
        const nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= n || nc < 0 || nc >= m || outside[nr][nc] || grid[nr][nc] === 1) continue;
        outside[nr][nc] = true;
        q.push([nr, nc]);
      }
    }
    // melt cheese with >= 2 outside faces
    const melt = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < m; c++) {
      if (grid[r][c] !== 1) continue;
      let faces = 0;
      for (let d = 0; d < 4; d++) {
        const nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nr < n && nc >= 0 && nc < m && outside[nr][nc]) faces++;
      }
      if (faces >= 2) melt.push([r, c]);
    }
    for (const [r, c] of melt) grid[r][c] = 0;
    time++;
  }
  return String(time);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 7562,
    title: '나이트의 이동',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/7562
// 나이트의 이동
//
// 체스 나이트가 (r1,c1)에서 (r2,c2)까지 최소 이동 횟수를 BFS로 구한다.
// 나이트의 이동: 8방향 L자 이동.

function solve(lines) {
  let idx = 0;
  const t = parseInt(lines[idx++].trim(), 10);
  const result = [];
  for (let tc = 0; tc < t; tc++) {
    const l = parseInt(lines[idx++].trim(), 10);
    const [sr, sc] = lines[idx++].trim().split(' ').map(Number);
    const [er, ec] = lines[idx++].trim().split(' ').map(Number);
    if (sr === er && sc === ec) { result.push(0); continue; }
    const moves = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
    const dist = Array.from({ length: l }, () => new Array(l).fill(-1));
    dist[sr][sc] = 0;
    const q = [[sr, sc]];
    let qi = 0;
    outer: while (qi < q.length) {
      const [r, c] = q[qi++];
      for (const [dr, dc] of moves) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= l || nc < 0 || nc >= l || dist[nr][nc] !== -1) continue;
        dist[nr][nc] = dist[r][c] + 1;
        if (nr === er && nc === ec) { result.push(dist[nr][nc]); break outer; }
        q.push([nr, nc]);
      }
    }
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2146,
    title: '다리 만들기',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/2146
// 다리 만들기
//
// 여러 섬이 있을 때 두 섬을 잇는 최단 다리 길이를 구한다.
// 1) 각 섬을 번호 매기기. 2) 모든 육지에서 BFS → 다른 섬 육지까지 거리 최솟값.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const grid = [];
  for (let i = 1; i <= n; i++) grid.push(lines[i].trim().split(' ').map(Number));
  const dr = [-1,1,0,0], dc = [0,0,-1,1];
  const island = Array.from({ length: n }, () => new Array(n).fill(-1));
  let islandId = 0;

  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (grid[r][c] !== 1 || island[r][c] !== -1) continue;
    const q = [[r, c]];
    island[r][c] = islandId;
    let qi = 0;
    while (qi < q.length) {
      const [cr, cc] = q[qi++];
      for (let d = 0; d < 4; d++) {
        const nr = cr + dr[d], nc = cc + dc[d];
        if (nr < 0 || nr >= n || nc < 0 || nc >= n || grid[nr][nc] !== 1 || island[nr][nc] !== -1) continue;
        island[nr][nc] = islandId;
        q.push([nr, nc]);
      }
    }
    islandId++;
  }

  const dist = Array.from({ length: n }, () => new Array(n).fill(-1));
  const q = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (grid[r][c] === 1) { dist[r][c] = 0; q.push([r, c]); }
  }
  let qi = 0, ans = Infinity;
  while (qi < q.length) {
    const [r, c] = q[qi++];
    for (let d = 0; d < 4; d++) {
      const nr = r + dr[d], nc = c + dc[d];
      if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
      if (grid[nr][nc] === 1 && island[nr][nc] !== island[r][c]) {
        ans = Math.min(ans, dist[r][c] + dist[nr][nc]);
      }
      if (dist[nr][nc] === -1) { dist[nr][nc] = dist[r][c] + 1; q.push([nr, nc]); }
    }
  }
  return String(ans);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2178,
    title: '미로 탐색',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/2178
// 미로 탐색
//
// N×M 미로에서 (1,1)부터 (N,M)까지 최소 이동 칸수를 BFS로 구한다.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const maze = [];
  for (let i = 1; i <= n; i++) maze.push(lines[i].trim().split('').map(Number));
  const dist = Array.from({ length: n }, () => new Array(m).fill(-1));
  dist[0][0] = 1;
  const q = [[0, 0]];
  const dr = [-1,1,0,0], dc = [0,0,-1,1];
  let qi = 0;
  while (qi < q.length) {
    const [r, c] = q[qi++];
    for (let d = 0; d < 4; d++) {
      const nr = r + dr[d], nc = c + dc[d];
      if (nr < 0 || nr >= n || nc < 0 || nc >= m || maze[nr][nc] === 0 || dist[nr][nc] !== -1) continue;
      dist[nr][nc] = dist[r][c] + 1;
      q.push([nr, nc]);
    }
  }
  return String(dist[n-1][m-1]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1600,
    title: '말이 되고픈 원숭이',
    tag: 'bfs',
    code: `// https://www.acmicpc.net/problem/1600
// 말이 되고픈 원숭이
//
// 원숭이가 체스 나이트처럼 K번 점프 가능. 최소 이동 횟수를 구한다.
// 상태: (r, c, 나이트이동횟수) → BFS.

function solve(lines) {
  const k = parseInt(lines[0].trim(), 10);
  const [w, h] = lines[1].trim().split(' ').map(Number);
  const grid = [];
  for (let i = 2; i <= h + 1; i++) grid.push(lines[i].trim().split(' ').map(Number));
  const dist = Array.from({ length: h }, () =>
    Array.from({ length: w }, () => new Array(k + 1).fill(-1))
  );
  dist[0][0][0] = 0;
  const q = [[0, 0, 0]];
  const dr4 = [-1,1,0,0], dc4 = [0,0,-1,1];
  const dr8 = [-2,-2,-1,-1,1,1,2,2], dc8 = [-1,1,-2,2,-2,2,-1,1];
  let qi = 0;
  while (qi < q.length) {
    const [r, c, jumps] = q[qi++];
    if (r === h-1 && c === w-1) return String(dist[r][c][jumps]);
    for (let d = 0; d < 4; d++) {
      const nr = r + dr4[d], nc = c + dc4[d];
      if (nr < 0 || nr >= h || nc < 0 || nc >= w || grid[nr][nc] === 1 || dist[nr][nc][jumps] !== -1) continue;
      dist[nr][nc][jumps] = dist[r][c][jumps] + 1;
      q.push([nr, nc, jumps]);
    }
    if (jumps < k) {
      for (let d = 0; d < 8; d++) {
        const nr = r + dr8[d], nc = c + dc8[d];
        if (nr < 0 || nr >= h || nc < 0 || nc >= w || grid[nr][nc] === 1 || dist[nr][nc][jumps+1] !== -1) continue;
        dist[nr][nc][jumps+1] = dist[r][c][jumps] + 1;
        q.push([nr, nc, jumps+1]);
      }
    }
  }
  return '-1';
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1495,
    title: '기타리스트',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1495
// 기타리스트
//
// 처음 볼륨 S에서 N번 곡 연주 후 가능한 최대 볼륨을 구하는 DP.
// dp[i][v]: i번째 곡 후 볼륨이 v이면 true.
// 각 곡에서 볼륨을 더하거나 빼는 경우를 체크.

function solve(lines) {
  const [n, s, m] = lines[0].trim().split(' ').map(Number);
  const d = lines[1].trim().split(' ').map(Number);
  let possible = new Set([s]);
  for (let i = 0; i < n; i++) {
    const next = new Set();
    for (const v of possible) {
      if (v + d[i] <= m) next.add(v + d[i]);
      if (v - d[i] >= 0) next.add(v - d[i]);
    }
    possible = next;
  }
  if (!possible.size) return '-1';
  return String(Math.max(...possible));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11052,
    title: '카드 구매하기',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/11052
// 카드 구매하기
//
// N개의 카드를 살 때 최대 비용을 구하는 DP.
// dp[i] = 카드 i개를 살 때 최대 비용.
// dp[i] = max(dp[i-j] + P[j]) for j=1..i

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const p = [0, ...lines[1].trim().split(' ').map(Number)];
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) dp[i] = Math.max(dp[i], dp[i - j] + p[j]);
  }
  return String(dp[n]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11054,
    title: '가장 긴 바이토닉 부분 수열',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/11054
// 가장 긴 바이토닉 부분 수열
//
// 증가 후 감소하는 바이토닉 수열 중 가장 긴 것의 길이를 구한다.
// inc[i]: arr[i]로 끝나는 LIS 길이.
// dec[i]: arr[i]에서 시작하는 LDS 길이.
// 답 = max(inc[i] + dec[i] - 1)

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = lines[1].trim().split(' ').map(Number);
  const inc = new Array(n).fill(1), dec = new Array(n).fill(1);
  for (let i = 1; i < n; i++)
    for (let j = 0; j < i; j++)
      if (arr[j] < arr[i]) inc[i] = Math.max(inc[i], inc[j] + 1);
  for (let i = n - 2; i >= 0; i--)
    for (let j = i + 1; j < n; j++)
      if (arr[j] < arr[i]) dec[i] = Math.max(dec[i], dec[j] + 1);
  let ans = 0;
  for (let i = 0; i < n; i++) ans = Math.max(ans, inc[i] + dec[i] - 1);
  return String(ans);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1958,
    title: 'LCS 3',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1958
// LCS 3
//
// 세 문자열의 최장 공통 부분 수열(LCS) 길이를 구하는 3차원 DP.
// dp[i][j][k] = A[0..i], B[0..j], C[0..k]의 LCS 길이.

function solve(lines) {
  const a = lines[0].trim(), b = lines[1].trim(), c = lines[2].trim();
  const [la, lb, lc] = [a.length, b.length, c.length];
  const dp = Array.from({ length: la + 1 }, () =>
    Array.from({ length: lb + 1 }, () => new Array(lc + 1).fill(0))
  );
  for (let i = 1; i <= la; i++)
    for (let j = 1; j <= lb; j++)
      for (let k = 1; k <= lc; k++) {
        if (a[i-1] === b[j-1] && b[j-1] === c[k-1]) dp[i][j][k] = dp[i-1][j-1][k-1] + 1;
        else dp[i][j][k] = Math.max(dp[i-1][j][k], dp[i][j-1][k], dp[i][j][k-1]);
      }
  return String(dp[la][lb][lc]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 9252,
    title: 'LCS 2',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/9252
// LCS 2
//
// 두 문자열의 LCS 길이와 LCS 자체를 출력한다.
// dp 테이블을 역추적하여 LCS 문자열을 복원한다.

function solve(lines) {
  const a = lines[0].trim(), b = lines[1].trim();
  const [la, lb] = [a.length, b.length];
  const dp = Array.from({ length: la + 1 }, () => new Array(lb + 1).fill(0));
  for (let i = 1; i <= la; i++)
    for (let j = 1; j <= lb; j++)
      dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] + 1 : Math.max(dp[i-1][j], dp[i][j-1]);
  let lcs = '';
  let i = la, j = lb;
  while (i > 0 && j > 0) {
    if (a[i-1] === b[j-1]) { lcs = a[i-1] + lcs; i--; j--; }
    else if (dp[i-1][j] > dp[i][j-1]) i--;
    else j--;
  }
  return dp[la][lb] + '\\n' + lcs;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11055,
    title: '가장 큰 증가 부분 수열',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/11055
// 가장 큰 증가 부분 수열
//
// 합이 가장 큰 증가 부분 수열의 합을 구한다.
// dp[i] = arr[i]로 끝나는 증가 부분 수열 중 최대 합.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = lines[1].trim().split(' ').map(Number);
  const dp = [...arr];
  for (let i = 1; i < n; i++)
    for (let j = 0; j < i; j++)
      if (arr[j] < arr[i]) dp[i] = Math.max(dp[i], dp[j] + arr[i]);
  return String(Math.max(...dp));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2698,
    title: '인접한 비트의 개수',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/2698
// 인접한 비트의 개수
//
// 길이 N인 비트열 중 인접한 1의 쌍이 K개인 개수를 구하는 DP.
// dp[n][k][last]: 길이 n, 쌍 k개, 마지막 비트 last일 때 경우의 수.

function solve(lines) {
  const t = parseInt(lines[0].trim(), 10);
  const result = [];
  const memo = {};
  function dp(n, k, last) {
    if (k < 0) return 0;
    if (n === 0) return k === 0 ? 1 : 0;
    const key = n + ',' + k + ',' + last;
    if (key in memo) return memo[key];
    const r = dp(n-1, k - last, 1) + dp(n-1, k, 0);
    memo[key] = r;
    return r;
  }
  for (let i = 1; i <= t; i++) {
    const [n, k] = lines[i].trim().split(' ').map(Number);
    result.push(dp(n, k, 0) + dp(n, k, 1));
  }
  return result.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1699,
    title: '제곱수의 합',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1699
// 제곱수의 합
//
// 주어진 N을 완전 제곱수의 합으로 나타낼 때 최소 항의 수.
// dp[i] = min(dp[i - j*j] + 1) for j^2 <= i

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= n; i++)
    for (let j = 1; j * j <= i; j++)
      dp[i] = Math.min(dp[i], dp[i - j*j] + 1);
  return String(dp[n]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11060,
    title: '점프 점프',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/11060
// 점프 점프
//
// 1번 칸에서 N번 칸까지 최소 점프 횟수를 구하는 DP.
// dp[i] = 위치 i에 도달하는 최소 점프 횟수.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = lines[1].trim().split(' ').map(Number);
  const dp = new Array(n).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    if (dp[i] === Infinity) continue;
    for (let j = 1; j <= arr[i] && i + j < n; j++)
      dp[i + j] = Math.min(dp[i + j], dp[i] + 1);
  }
  return dp[n - 1] === Infinity ? '-1' : String(dp[n - 1]);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1965,
    title: '상자넣기',
    tag: 'dp',
    code: `// https://www.acmicpc.net/problem/1965
// 상자넣기
//
// 상자 크기 수열에서 가장 긴 증가 부분 수열(LIS) 길이를 구한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const arr = lines[1].trim().split(' ').map(Number);
  const dp = new Array(n).fill(1);
  for (let i = 1; i < n; i++)
    for (let j = 0; j < i; j++)
      if (arr[j] < arr[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
  return String(Math.max(...dp));
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2504,
    title: '괄호의 값',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/2504
// 괄호의 값
//
// () = 2, [] = 3이고 XY = X+Y, (X) = 2*X, [X] = 3*X.
// 스택으로 괄호 값을 계산한다.

function solve(lines) {
  const s = lines[0].trim();
  const stack = [];
  let cur = 0;
  for (const c of s) {
    if (c === '(') { stack.push(cur); cur = 0; stack.push('('); }
    else if (c === '[') { stack.push(cur); cur = 0; stack.push('['); }
    else if (c === ')') {
      if (!stack.length || stack[stack.length-1] !== '(') return '0';
      stack.pop();
      const inside = cur || 1;
      cur = (stack.pop() || 0) + inside * 2;
    } else {
      if (!stack.length || stack[stack.length-1] !== '[') return '0';
      stack.pop();
      const inside = cur || 1;
      cur = (stack.pop() || 0) + inside * 3;
    }
  }
  if (stack.length) return '0';
  return String(cur);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2493,
    title: '탑 (레이저)',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/2493
// 탑
//
// 각 탑이 쏜 레이저를 받는 탑 번호를 구한다.
// 왼쪽에서 오른쪽으로 처리하며 스택에 (높이, 번호)를 유지.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const h = lines[1].trim().split(' ').map(Number);
  const result = new Array(n).fill(0);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && stack[stack.length-1][0] < h[i]) stack.pop();
    result[i] = stack.length ? stack[stack.length-1][1] : 0;
    stack.push([h[i], i + 1]);
  }
  return result.join(' ');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 3986,
    title: '좋은 단어',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/3986
// 좋은 단어
//
// 쌍을 이루는 선이 교차하지 않으면 좋은 단어.
// 스택으로 같은 문자가 연속으로 나타나면 pop, 아니면 push.
// 최종 스택이 비면 좋은 단어.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  let count = 0;
  for (let i = 1; i <= n; i++) {
    const word = lines[i].trim();
    const stack = [];
    let good = true;
    for (const c of word) {
      if (stack.length && stack[stack.length-1] === c) stack.pop();
      else stack.push(c);
    }
    if (!stack.length) count++;
  }
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1874,
    title: '스택 수열',
    tag: 'stack',
    code: `// https://www.acmicpc.net/problem/1874
// 스택 수열
//
// 1부터 N까지를 순서대로 스택에 push/pop하여 주어진 수열을 만들 수 있는지 확인.
// 가능하면 연산 순서 출력, 불가능하면 NO 출력.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const seq = [];
  for (let i = 1; i <= n; i++) seq.push(parseInt(lines[i].trim(), 10));
  const stack = [], ops = [];
  let cur = 1, idx = 0;
  while (idx < n) {
    if (stack.length && stack[stack.length-1] === seq[idx]) {
      stack.pop(); ops.push('-'); idx++;
    } else if (cur <= n) {
      stack.push(cur++); ops.push('+');
    } else {
      return 'NO';
    }
  }
  return ops.join('\\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1021,
    title: '회전하는 큐',
    tag: 'deque',
    code: `// https://www.acmicpc.net/problem/1021
// 회전하는 큐
//
// 덱에서 원하는 원소를 꺼내기 위한 최소 이동 횟수를 구한다.
// 왼쪽/오른쪽 회전 중 더 적은 쪽을 선택한다.

function solve(lines) {
  const [n, m] = lines[0].trim().split(' ').map(Number);
  const targets = lines[1].trim().split(' ').map(Number);
  const deque = Array.from({ length: n }, (_, i) => i + 1);
  let ops = 0;
  for (const t of targets) {
    const idx = deque.indexOf(t);
    const left = idx, right = deque.length - idx;
    if (left <= right) {
      ops += left;
      for (let i = 0; i < left; i++) deque.push(deque.shift());
    } else {
      ops += right;
      for (let i = 0; i < right; i++) deque.unshift(deque.pop());
    }
    deque.shift();
  }
  return String(ops);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2346,
    title: '풍선 터뜨리기',
    tag: 'deque',
    code: `// https://www.acmicpc.net/problem/2346
// 풍선 터뜨리기
//
// 풍선에 적힌 수만큼 이동하여 다음 풍선을 터뜨리는 순서를 구한다.
// 덱으로 순환 이동을 시뮬레이션한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const vals = lines[1].trim().split(' ').map(Number);
  const deque = vals.map((v, i) => [i + 1, v]);
  const result = [];
  result.push(deque[0][0]);
  let move = deque[0][1];
  deque.shift();
  while (deque.length) {
    if (move > 0) {
      for (let i = 0; i < move - 1; i++) deque.push(deque.shift());
    } else {
      for (let i = 0; i < -move; i++) deque.unshift(deque.pop());
    }
    result.push(deque[0][0]);
    move = deque[0][1];
    deque.shift();
  }
  return result.join(' ');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1967,
    title: '트리의 지름',
    tag: 'tree',
    code: `// https://www.acmicpc.net/problem/1967
// 트리의 지름 (인접 리스트)
//
// 트리에서 임의 노드 → 가장 먼 노드 u → u에서 가장 먼 노드까지 거리.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  if (n === 1) return '0';
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 1; i < n; i++) {
    const [p, c, w] = lines[i].trim().split(' ').map(Number);
    adj[p].push([c, w]); adj[c].push([p, w]);
  }
  function bfs(start) {
    const dist = new Array(n + 1).fill(-1);
    dist[start] = 0;
    const q = [start];
    let qi = 0, far = start;
    while (qi < q.length) {
      const cur = q[qi++];
      for (const [next, w] of adj[cur]) {
        if (dist[next] !== -1) continue;
        dist[next] = dist[cur] + w;
        if (dist[next] > dist[far]) far = next;
        q.push(next);
      }
    }
    return [far, dist[far]];
  }
  const [u] = bfs(1);
  const [, d] = bfs(u);
  return String(d);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2250,
    title: '트리의 높이와 너비',
    tag: 'tree',
    code: `// https://www.acmicpc.net/problem/2250
// 트리의 높이와 너비
//
// 트리를 그릴 때 같은 레벨의 열 번호 중 최대 너비를 갖는 레벨과 그 너비를 출력.
// 중위 순회 순서가 열 번호가 된다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const left = new Array(n + 1).fill(-1);
  const right = new Array(n + 1).fill(-1);
  const parent = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    const [node, l, r] = lines[i].trim().split(' ').map(Number);
    left[node] = l; right[node] = r;
    if (l !== -1) parent[l] = node;
    if (r !== -1) parent[r] = node;
  }
  let root = 1;
  while (parent[root]) root = parent[root];
  const level = new Array(n + 1).fill(0);
  const minCol = new Array(n + 1).fill(Infinity);
  const maxCol = new Array(n + 1).fill(-Infinity);
  let col = 0;

  function inorder(node, dep) {
    if (node === -1) return;
    inorder(left[node], dep + 1);
    col++;
    level[node] = dep;
    minCol[dep] = Math.min(minCol[dep], col);
    maxCol[dep] = Math.max(maxCol[dep], col);
    inorder(right[node], dep + 1);
  }

  inorder(root, 1);
  let ansLevel = 1, ansWidth = 0;
  for (let d = 1; d <= n; d++) {
    if (maxCol[d] === -Infinity) continue;
    const w = maxCol[d] - minCol[d] + 1;
    if (w > ansWidth) { ansWidth = w; ansLevel = d; }
  }
  return ansLevel + ' ' + ansWidth;
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11000,
    title: '강의실 배정',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/11000
// 강의실 배정
//
// 최소 강의실 수를 구하는 그리디 문제.
// 시작 시간 순 정렬 후 최소 힙으로 종료 시간 관리.
// 현재 강의 시작이 힙 top보다 늦으면 그 강의실 재사용, 아니면 새 강의실.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const lectures = [];
  for (let i = 1; i <= n; i++) lectures.push(lines[i].trim().split(' ').map(Number));
  lectures.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const heap = [];
  function push(v) {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i-1)>>1;
      if (heap[p] <= heap[i]) break;
      [heap[p],heap[i]] = [heap[i],heap[p]]; i = p;
    }
  }
  function pop() {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let m = i, l = 2*i+1, r = 2*i+2;
        if (l < heap.length && heap[l] < heap[m]) m = l;
        if (r < heap.length && heap[r] < heap[m]) m = r;
        if (m === i) break;
        [heap[m],heap[i]] = [heap[i],heap[m]]; i = m;
      }
    }
    return top;
  }

  for (const [s, e] of lectures) {
    if (heap.length && heap[0] <= s) pop();
    push(e);
  }
  return String(heap.length);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 1931,
    title: '회의실 배정',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/1931
// 회의실 배정
//
// 한 개의 회의실에서 최대 많은 회의를 배정하는 그리디 문제.
// 종료 시간 오름차순 → 같으면 시작 시간 오름차순 정렬 후 순서대로 선택.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const meetings = [];
  for (let i = 1; i <= n; i++) meetings.push(lines[i].trim().split(' ').map(Number));
  meetings.sort((a, b) => a[1] !== b[1] ? a[1] - b[1] : a[0] - b[0]);
  let count = 0, end = 0;
  for (const [s, e] of meetings) {
    if (s >= end) { count++; end = e; }
  }
  return String(count);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 2109,
    title: '순서대로 \'강의\'',
    tag: 'greedy',
    code: `// https://www.acmicpc.net/problem/2109
// 순서대로 강의
//
// 마감일과 강사료가 주어진 강의에서 최대 강사료를 구하는 그리디 문제.
// 강사료 내림차순 정렬 후, 마감일 내 최대한 뒤에 배정한다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const lectures = [];
  for (let i = 1; i <= n; i++) {
    const [p, d] = lines[i].trim().split(' ').map(Number);
    lectures.push([p, d]);
  }
  lectures.sort((a, b) => b[0] - a[0]);
  const maxD = Math.max(...lectures.map(l => l[1]));
  const slots = new Array(maxD + 1).fill(false);
  let total = 0;
  for (const [p, d] of lectures) {
    for (let day = d; day >= 1; day--) {
      if (!slots[day]) { slots[day] = true; total += p; break; }
    }
  }
  return String(total);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
  {
    num: 11000,
    title: '강의실 배정',
    tag: 'priority-queue',
    code: `// https://www.acmicpc.net/problem/11000
// 강의실 배정 (우선순위 큐)
//
// N개 강의를 최소 강의실 수로 배정. 종료 시간을 최소 힙에 유지하며 처리.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const lec = [];
  for (let i = 1; i <= n; i++) lec.push(lines[i].trim().split(' ').map(Number));
  lec.sort((a, b) => a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]);
  const ends = [];
  function hpush(v) {
    ends.push(v);
    let i = ends.length - 1;
    while (i > 0) {
      const p = (i-1)>>1;
      if (ends[p] <= ends[i]) break;
      [ends[p],ends[i]]=[ends[i],ends[p]]; i=p;
    }
  }
  function hpop() {
    const t = ends[0], last = ends.pop();
    if (ends.length) {
      ends[0] = last;
      let i = 0;
      while (true) {
        let m = i, l = 2*i+1, r = 2*i+2;
        if (l < ends.length && ends[l] < ends[m]) m=l;
        if (r < ends.length && ends[r] < ends[m]) m=r;
        if (m===i) break;
        [ends[m],ends[i]]=[ends[i],ends[m]]; i=m;
      }
    }
    return t;
  }
  for (const [s, e] of lec) {
    if (ends.length && ends[0] <= s) hpop();
    hpush(e);
  }
  return String(ends.length);
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\\n');
  console.log(solve(input));
}`,
  },
];

const today = new Date();
const kstToday = new Date(today.toLocaleString('en-US', { timeZone: 'Asia/Seoul' }));
const dateStr = kstToday.getFullYear() + '-' +
  String(kstToday.getMonth() + 1).padStart(2, '0') + '-' +
  String(kstToday.getDate()).padStart(2, '0');

const solutionsDir = path.join('baekjoon', 'solutions');

// 오늘 날짜로 이미 파일이 있으면 중복 방지
const todayFiles = fs.readdirSync(solutionsDir).filter(f => f.startsWith(dateStr));
if (todayFiles.length > 0) {
  console.log(`오늘(${dateStr}) 파일이 이미 존재합니다: ${todayFiles[0]}`);
  process.exit(0);
}

// 자동화 시작일(2026-08-25) 이후 파일만 세어 인덱스 계산
const automatedCount = fs.readdirSync(solutionsDir)
  .filter(f => {
    if (!f.endsWith('.js')) return false;
    const d = f.slice(0, 10);
    return d >= '2026-08-25';
  }).length;

if (automatedCount >= problems.length) {
  console.log('문제 목록이 소진됐습니다. 추가가 필요합니다.');
  process.exit(0);
}

const problem = problems[automatedCount];
const fileName = `${dateStr}-${problem.num}-${problem.tag}.js`;
const filePath = path.join('baekjoon', 'solutions', fileName);
const commitMsg = `백준 ${problem.num}번 ${problem.title} 풀이 추가`;

fs.writeFileSync(filePath, problem.code, 'utf-8');
fs.writeFileSync('.github/scripts/.last-commit-msg', commitMsg, 'utf-8');

console.log(`생성: ${fileName} (index ${automatedCount})`);
