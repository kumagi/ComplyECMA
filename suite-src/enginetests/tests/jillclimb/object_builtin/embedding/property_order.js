/*---
description: jillclimb object_builtin::embedding::property_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let o = {
  get first() {
    Reflect.deleteProperty(this, "deleted");
    Object.defineProperty(this, "hidden", { enumerable: true });
    this.extra = 1;
    return Object.values({
      get nested() {
        return 5;
      },
    })[0];
  },
  deleted: 3,
};
Object.defineProperty(o, "hidden", { value: 7, configurable: true });
let pairs = Object.entries(o);
checkEval(pairs.length === 2 && pairs[0][0] === "first" && pairs[0][1] === 5
  && pairs[1][0] === "hidden" && pairs[1][1] === 7, "true");


;__ce.end(undefined);
