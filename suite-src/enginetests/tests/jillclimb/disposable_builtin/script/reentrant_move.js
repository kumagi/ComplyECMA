/*---
description: jillclimb disposable_builtin::script::reentrant_move
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Reflect.get = null;
const s = new DisposableStack();
let out, trace = 0;
s.defer(function() {
  trace = trace * 10 + 1;
});
const resource = {
  get [Symbol.dispose]() {
    if (this !== resource) throw 1;
    out = s.move().move();
    out.defer(function() {
      trace = trace * 10 + 2;
    });
    return function() {
      trace = trace * 10 + 3;
    };
  },
};
if (s.use(resource) !== resource) throw 2;
s.dispose();
if (!s.disposed || out.disposed || trace !== 0) throw 3;
out.dispose();
checkEval(trace === 321, "true");


;__ce.end(undefined);
