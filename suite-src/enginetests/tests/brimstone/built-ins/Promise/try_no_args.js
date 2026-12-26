/*---
description: brimstone built-ins/Promise/try_no_args.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

Promise.try()
  .then(
    () => {
      throw new Test262Error("Promise should not resolve");
    },
    (error) => {
      assert(error instanceof TypeError);
    }
  )
  .then($DONE, $DONE);