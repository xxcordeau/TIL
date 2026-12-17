// https://www.acmicpc.net/problem/7569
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
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}