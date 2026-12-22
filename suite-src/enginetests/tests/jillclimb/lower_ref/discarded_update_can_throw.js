/*---
description: jillclimb lower_ref::discarded_update_can_throw
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() {
  let log = 0;
  let a = {
    get x() {
      return Symbol();
    },
    set x(v) {
      log += 100;
    },
  };
  try {
    a.x++;
  } catch (e) {
    if (e instanceof TypeError) log += 1;
  }
  let b = {
    get x() {
      return "6";
    },
    set x(v) {
      throw v;
    },
  };
  try {
    for (let i = 0; i < 1; b.x++) i = 1;
  } catch (e) {
    log += e;
  } finally {
    log += 10;
  }
  return log;
}
checkEval(f(), "18");


;__ce.end(undefined);
