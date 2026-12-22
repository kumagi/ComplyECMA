/*---
description: jillclimb typed_arguments::invalid_bigint_index
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = new BigInt64Array([2n]);
let log = "";
const index = {
  [Symbol.toPrimitive](hint) {
    log += hint;
    return 0n;
  },
};
const value = {
  valueOf() {
    log += "value";
    return 7n;
  },
};
let rejected = false;
try {
  a.with(index, value);
} catch (e) {
  rejected = e instanceof TypeError;
}
checkEval(rejected && log === "number" && a[0] === 2n, "true");


;__ce.end(undefined);
