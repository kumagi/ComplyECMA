/*---
group: small
title: A closure next to one that uses the large variable
---*/
function outer() {
  var x = bigBuffer();
  var f = function () {
    return x;
  };
  return function () {
    return 1;
  };
}
function step(i) {
  keep.push(outer());
}
