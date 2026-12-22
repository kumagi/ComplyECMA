/*---
description: jillclimb temporal_compare::abrupt
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const cmp = Temporal.Duration.compare;
let log = "", one, two;
const x = {
  get days() {
    log += "a";
    return {
      valueOf() {
        log += "b";
        throw 42;
      },
    };
  },
};
const y = {
  get hours() {
    log += "c";
    return 1.25;
  },
  get years() {
    log += "d";
  },
};
const z = {
  get relativeTo() {
    log += "e";
  },
};
try {
  cmp(x, y, z);
} catch (err) {
  one = err === 42;
}
try {
  cmp("PT0S", y, z);
} catch (err) {
  two = err instanceof RangeError;
}
checkEval(one && two && log === "abc", "true");


;__ce.end(undefined);
