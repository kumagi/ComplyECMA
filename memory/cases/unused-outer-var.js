/*---
group: small
title: A closure that uses no outer variable
---*/
function outer() {
  var x = bigBuffer();
  x[0] = 1;
  return function inner() {
    return 1;
  };
}
function step(i) {
  keep.push(outer());
}
