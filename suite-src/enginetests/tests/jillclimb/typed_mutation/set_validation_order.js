/*---
description: jillclimb typed_mutation::set_validation_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let b = new ArrayBuffer(2), a = new Uint8Array(b), order = "";
let src = {
  get length() {
    order += "l";
    return {
      valueOf() {
        order += "v";
        throw 13;
      },
    };
  },
};
let off = {
  valueOf() {
    order += "o";
    return -1;
  },
};
try {
  a.set.call({}, src, off);
} catch (e) {
  if (e instanceof TypeError) order += "t";
}
try {
  a.set(src, Infinity);
} catch (e) {
  if (e === 13) order += "e";
}
b.transfer();
try {
  a.set(src, off);
} catch (e) {
  if (e instanceof RangeError) order += "r";
}
try {
  a.set(src);
} catch (e) {
  if (e instanceof TypeError) order += "d";
}
checkEval(order === "tlveord", "true");


;__ce.end(undefined);
