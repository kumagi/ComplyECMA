/*---
group: small
title: The argument of the first next() of an async generator
---*/
var never = new Promise(function () {});
async function* g() {
  await never;
}
function step(i) {
  var it = g();
  it.next(bigBuffer());
  keep.push(it);
}
