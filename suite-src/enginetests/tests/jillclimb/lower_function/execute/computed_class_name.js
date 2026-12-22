/*---
description: jillclimb lower_function::execute::computed_class_name
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const symbol = Symbol("tag");
let calls = 0;
const key = {
  [Symbol.toPrimitive]() {
    return ++calls === 1 ? symbol : "other";
  },
};
const object = {
  [key]: class {
    static seen = this.name;
    static name = "changed";
  },
};
checkEval(calls === 1 && object[symbol].seen === "[tag]"
  && object[symbol].name === "changed" && !("other" in object), "true");


;__ce.end(undefined);
