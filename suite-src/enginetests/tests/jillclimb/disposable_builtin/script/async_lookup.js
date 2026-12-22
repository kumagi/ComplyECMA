/*---
description: jillclimb disposable_builtin::script::async_lookup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const s = new AsyncDisposableStack();
let n = 0, rejected, thrown;
const x = {
  get [Symbol.asyncDispose]() {
    n++;
    return null;
  },
  get [Symbol.dispose]() {
    n++;
    return function() {};
  },
};
if (s.use(x) !== x || s.use(undefined) !== undefined) throw 1;
const y = {
  [Symbol.asyncDispose]: 0,
  get [Symbol.dispose]() {
    n++;
  },
};
try {
  s.use(y);
} catch (e) {
  rejected = e instanceof TypeError;
}
try {
  s.use({
    get [Symbol.asyncDispose]() {
      throw x;
    },
  });
} catch (e) {
  thrown = e;
}
checkEval(n === 2 && rejected && thrown === x && !s.disposed, "true");


;__ce.end(undefined);
