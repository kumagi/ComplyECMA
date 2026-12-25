/*---
group: small
title: Iterator.concat past its first, large iterable
---*/
function step(i) {
  var it = Iterator.concat([bigBuffer()], [1, 2, 3]);
  it.next();
  it.next();
  keep.push(it);
}
