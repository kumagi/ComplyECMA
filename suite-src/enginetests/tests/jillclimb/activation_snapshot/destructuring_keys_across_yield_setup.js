/*---
description: jillclimb activation_snapshot::destructuring_keys_across_yield_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let first = Symbol("key"), second = Symbol("key"), name = first, log = "";
let key = {
  [Symbol.toPrimitive](hint) {
    log += hint;
    return name;
  },
};
let src = {
  get [first]() {
    log += "v";
  },
  [second]: 2,
};
let dest = {}, old = dest, rest;
function* write() {
  ({ [key]: dest[key] = yield 5, ...rest } = src);
}
let g = write();
checkEval(g.next().value === 5 && log === "stringv", "true");


;__ce.end(undefined);
