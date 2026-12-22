/*---
description: jillclimb regexp::script::split_with_rejected_writes_and_revocation
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
const pair = Proxy.revocable(
  {},
  {
    get() {
      throw 1;
    },
    set() {
      log += "S";
      return false;
    },
  },
);
const re = {
  flags: "",
  constructor: {
    [Symbol.species]: function() {
      log += "C";
      return pair.proxy;
    },
  },
};
const split = RegExp.prototype[Symbol.split];
try {
  split.call(re, "s");
} catch (e) {
  if (e instanceof TypeError) log += "T";
}
const limit = {
  valueOf() {
    log += "L";
    pair.revoke();
    return 0;
  },
};
const empty = split.call(re, "s", limit);
try {
  split.call(re, "");
} catch (e) {
  if (e instanceof TypeError) log += "R";
}
checkEval(empty.length === 0 && log === "CSTCLCR", "true");


;__ce.end(undefined);
