/*---
description: jillclimb vm_async_generator::suspended_generator
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 0;
async function* g() {
  n = 1;
  let sent = yield 2;
  return sent * 2;
}
var it = g();
checkEval(n === 0 && Object.getPrototypeOf(it) === g.prototype
  && it[Symbol.asyncIterator]() === it, "true");


;__ce.end(undefined);
