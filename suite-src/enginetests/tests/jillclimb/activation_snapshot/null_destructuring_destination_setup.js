/*---
description: jillclimb activation_snapshot::null_destructuring_destination_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  dest = null,
  key = {
    toString() {
      log += "k";
      return "x";
    },
  };
let it = {
  [Symbol.iterator]() {
    return this;
  },
  next() {
    log += "n";
    return {};
  },
  get return() {
    log += "r";
    throw "close";
  },
};
function* write() {
  [dest[key] = yield 1] = it;
}
let g = write();
checkEval(g.next().value === 1 && log === "n", "true");


;__ce.end(undefined);
