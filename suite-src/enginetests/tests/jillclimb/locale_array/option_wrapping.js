/*---
description: jillclimb locale_array::option_wrapping
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
Object.defineProperty(Object.prototype, "localeMatcher", {
  get() {
    if (this.valueOf() === 42) n++;
    else throw 1;
    return "best fit";
  },
});
const f = Intl.ListFormat.supportedLocalesOf;
checkEval(f("en")[0] === "en" && f("en", 42)[0] === "en" && n === 1, "true");


;__ce.end(undefined);
