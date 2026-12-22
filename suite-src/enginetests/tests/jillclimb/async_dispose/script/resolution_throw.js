/*---
description: jillclimb async_dispose::script::resolution_throw
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const s = new AsyncDisposableStack(), x = {}, p = Promise.resolve(0);
let stage = 0, caught;
Object.defineProperty(p, "constructor", {
  get() {
    stage++;
    throw x;
  },
});
s.defer(() => {
  stage++;
  throw 1;
});
s.defer(() => p);
s.use(null);
s.disposeAsync().catch(e => {
  caught = e;
});
checkEval(stage === 2 && caught === undefined, "true");


;__ce.end(undefined);
