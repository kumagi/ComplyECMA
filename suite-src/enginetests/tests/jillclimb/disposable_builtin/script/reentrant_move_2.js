/*---
description: jillclimb disposable_builtin::script::reentrant_move_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const s = new DisposableStack();
const x = {
  get [Symbol.dispose]() {
    s.dispose();
    return function() {
      throw 1;
    };
  },
};
checkEval(s.use(x) === x && s.disposed && s.dispose() === undefined, "true");


;__ce.end(undefined);
