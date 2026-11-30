// https://www.acmicpc.net/problem/11286
// 절댓값 힙
//
// 절댓값이 가장 작은 값을 출력하는 우선순위 큐 구현.
// 절댓값이 같으면 더 작은 수를 먼저 출력한다.
// 최소 힙을 직접 구현하되 비교 기준을 절댓값으로 맞춘다.

function solve(lines) {
  const n = parseInt(lines[0].trim(), 10);
  const heap = [];

  function push(val) {
    heap.push(val);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      const pv = heap[p], cv = heap[i];
      if (Math.abs(pv) < Math.abs(cv) || (Math.abs(pv) === Math.abs(cv) && pv <= cv)) break;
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
        let best = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        function better(a, b) {
          return Math.abs(heap[a]) < Math.abs(heap[b]) ||
            (Math.abs(heap[a]) === Math.abs(heap[b]) && heap[a] < heap[b]);
        }
        if (l < heap.length && better(l, best)) best = l;
        if (r < heap.length && better(r, best)) best = r;
        if (best === i) break;
        [heap[best], heap[i]] = [heap[i], heap[best]];
        i = best;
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
  return result.join('\n');
}

module.exports = solve;

if (require.main === module) {
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}
