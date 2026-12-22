/*---
description: jillclimb forward::dense::ordered_effects
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = [65, 66, 67];
let trace = "";
const p = {
  get 1() {
    trace += "g";
    return 88;
  },
  set 1(n) {
    if (this === a && n === 70) trace += "s";
  },
  get 2() {
    if (this === a) trace += "e";
    return 89;
  },
};
Object.defineProperty(a, "0", {
  get: function() {
    trace += "a";
    a.length = 1;
    Object.setPrototypeOf(a, p);
    a[1] = 70;
    return 65;
  },
});
checkEval(String.fromCodePoint.apply(null, a) === "AXY"
  && trace === "asge" && a.length === 1
  && Object.getOwnPropertyDescriptor(a, "1") === undefined, "true");


;__ce.end(undefined);
