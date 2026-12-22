/*---
description: jillclimb regexp_builtin::proxy::aliased_getter_observes_the_original_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const p = RegExp.prototype;
const global = Object.getOwnPropertyDescriptor(p, "global").get;
const r = /a/g;
Object.defineProperty(r, "source", { get: global });
let reads = 0;
const holder = {
  get flags() {
    reads++;
    return "i";
  },
};
Object.defineProperty(holder, "source", { get: global });
let errors = 0;
for (const receiver of [holder, Object.create(p)]) {
  try {
    p.toString.call(receiver);
  } catch (e) {
    if (e instanceof TypeError) errors++;
  }
}
const numbers = { source: -18446744073709551617n, flags: 12n };
checkEval(p.toString.call(r) === "/true/g" && reads === 0 && errors === 2
  && p.toString.call(numbers) === "/-18446744073709551617/12", "true");


;__ce.end(undefined);
