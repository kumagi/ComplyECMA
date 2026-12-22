/*---
description: jillclimb array_search::primitive_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let captured;
Object.defineProperty(Number.prototype, "length", { value: 2 });
Object.defineProperty(Number.prototype, "0", {
  get() {
    "use strict";
    captured = this;
    this[1] = 7;
    return 4;
  },
});
checkEval(Array.prototype.indexOf.call(3, 7) === 1
  && typeof captured === "object" && captured.valueOf() === 3, "true");


;__ce.end(undefined);
