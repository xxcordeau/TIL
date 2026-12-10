// https://www.acmicpc.net/problem/11047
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
  const input = require('fs').readFileSync('/dev/stdin').toString().split('\n');
  console.log(solve(input));
}