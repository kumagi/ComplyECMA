/*---
description: jillclimb activation_snapshot::start_yield_and_completion_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
function* g(n = 2) {
  try {
    n += yield () => n;
    return n;
  } catch (e) {
    log += e;
  } finally {
    yield n;
    log += "f";
  }
}
let a = g(), b = g(7), alias = b, c = g();
let read = b.next().value;
checkEval(c.return(0).done && read() === 7, "true");


;__ce.end(undefined);
