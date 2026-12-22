/*---
description: jillclimb guest_realm::embedding::async_completion_at_call_limit_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let called = false;
const obj = {
  get then() {
    called = true;
  },
};
checkEval(true, "true");


;__ce.end(undefined);
