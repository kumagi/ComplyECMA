/*---
group: small
title: A finished array iterator
---*/
function step(i) {
  var b = [bigBuffer()];
  var it = b[Symbol.iterator]();
  it.next();
  it.next();
  keep.push(it);
}
