/*---
description: jillclimb typed_mutation::set_interleaves_reads_and_writes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = new BigUint64Array(3), order = "";
let src = {
  get length() {
    order += "l";
    return 3;
  },
  get 0() {
    order += "a";
    return {
      valueOf() {
        order += "v";
        return -1n;
      },
    };
  },
  get 1() {
    if (a[0] === 18446744073709551615n) order += "b";
    a[2] = 9n;
    return {
      valueOf() {
        throw src;
      },
    };
  },
  get 2() {
    order += "c";
  },
};
try {
  a.set(src);
} catch (e) {
  if (e === src) order += "x";
}
checkEval(order === "lavbx" && a[1] === 0n && a[2] === 9n, "true");


;__ce.end(undefined);
