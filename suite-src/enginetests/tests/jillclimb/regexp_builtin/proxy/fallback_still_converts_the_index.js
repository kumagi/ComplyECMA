/*---
description: jillclimb regexp_builtin::proxy::fallback_still_converts_the_index
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const r = /a/;
let traps = 0;
r.exec = new Proxy(
  {},
  {
    get() {
      traps++;
      throw 1;
    },
  },
);
const boxed = Object(19);
r.lastIndex = boxed;
const hit = r.test("a") && r.lastIndex === boxed;
let errors = 0;
for (const index of [Symbol(), 1n]) {
  r.lastIndex = index;
  try {
    r.test("a");
  } catch (e) {
    if (e instanceof TypeError && r.lastIndex === index) errors++;
  }
}
checkEval(hit && errors === 2 && traps === 0, "true");


;__ce.end(undefined);
