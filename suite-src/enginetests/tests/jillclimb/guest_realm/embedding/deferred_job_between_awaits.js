/*---
description: jillclimb guest_realm::embedding::deferred_job_between_awaits
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "";
async function mark(s) {
  await 0;
  trace += s;
}
function leaf() {
  trace += "unexpected";
}
mark("a");
Promise.resolve().then(() => {
  try {
    leaf();
  } catch (e) {
    if (e instanceof RangeError) trace += "b";
  }
});
mark("c");

function full() {
  return drain() === undefined;
}
checkEval(trace === "", "true");


;__ce.end(undefined);
