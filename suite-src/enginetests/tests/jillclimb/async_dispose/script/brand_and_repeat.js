/*---
description: jillclimb async_dispose::script::brand_and_repeat
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = new AsyncDisposableStack(), b = new DisposableStack();
let n = 0;
const p = a.disposeAsync(), q = a[Symbol.asyncDispose]();
p.then(v => {
  if (v === undefined) n++;
});
a.disposeAsync.call(b).catch(e => {
  if (e instanceof TypeError) n++;
});
checkEval(p !== q && a.disposed && !b.disposed && n === 0, "true");


;__ce.end(undefined);
