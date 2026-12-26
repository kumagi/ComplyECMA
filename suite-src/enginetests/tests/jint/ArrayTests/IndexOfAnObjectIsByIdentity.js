/*---
description: jint ArrayTests::IndexOfAnObjectIsByIdentity
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((() => {
  var a = {}, b = {}, list = [a, 1, 'x', b, NaN, a];
  return [
    list.indexOf(a), list.indexOf(b), list.indexOf({}), list.indexOf(a, 1), list.indexOf(b, -3),
    list.indexOf('x'), list.indexOf(1), list.indexOf(NaN), [,a].indexOf(a), [,].indexOf(undefined)
  ].join();
})(), "0,3,-1,5,3,2,1,-1,1,-1");

;__ce.end(undefined);
