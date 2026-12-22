/*---
description: jillclimb async_dispose::script::thenable_after_throw
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "", error;
const s = new AsyncDisposableStack(), a = {}, b = {};
s.adopt(a, v => ({
  get then() {
    trace += "g";
    return function(resolve, reject) {
      trace += "h";
      reject(v);
      resolve(0);
      throw 1;
    };
  },
}));
s.defer(() => {
  trace += "d";
  throw b;
});
s.disposeAsync().catch(e => {
  trace += "e";
  error = e;
});
s.disposeAsync().then(() => {
  trace += "r";
});
checkEval(s.disposed && trace === "dg", "true");


;__ce.end(undefined);
