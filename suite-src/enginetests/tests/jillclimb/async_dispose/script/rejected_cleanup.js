/*---
description: jillclimb async_dispose::script::rejected_cleanup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const s = new AsyncDisposableStack(), x = {};
let n = 0, error;
s.use(null);
s.defer(() => {
  n = n * 10 + 1;
  throw 1;
});
s.use({
  [Symbol.dispose]() {
    n = n * 10 + 2;
    throw x;
  },
});
s.adopt(3, v => {
  n = v;
  throw undefined;
});
s.disposeAsync().catch(e => {
  error = e;
});
checkEval(s.disposed && n === 32 && error === undefined, "true");


;__ce.end(undefined);
