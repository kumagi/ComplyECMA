/*---
description: jillclimb regexp::script::primitive_groups_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let previous, count = 0;
Object.defineProperty(Number.prototype, "item", {
  get() {
    if (previous && this !== previous) throw 1;
    previous = this;
    return {
      toString() {
        return ++count;
      },
    };
  },
});
const re = {
  flags: "",
  exec() {
    return { 0: "a", groups: 17 };
  },
};
const s = RegExp.prototype[Symbol.replace].call(re, "abc", "$<item>/$<item>");
checkEval(count === 2 && previous.valueOf() === 17 && s === "1/2bc", "true");


;__ce.end(undefined);
