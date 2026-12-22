/*---
description: jillclimb typed_factory::buffer_coercion_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let b = new ArrayBuffer(4, { maxByteLength: 16 }), log = "";
let offset = {
  valueOf() {
    log += "o";
    b.resize(8);
    return 4;
  },
};
let length = {
  valueOf() {
    log += "l";
    return undefined;
  },
};
let a = new Uint16Array(b, offset, length);
b.resize(12);
let fixed = a.byteOffset === 4 && a.length === 0;
b.transfer();
try {
  new Uint16Array(b, {
    valueOf() {
      log += "m";
      return 1;
    },
  }, length);
} catch (e) {
  if (e instanceof RangeError) log += "r";
}
try {
  new Uint16Array(b, 0, length);
} catch (e) {
  if (e instanceof TypeError) log += "t";
}
checkEval(fixed && log === "olmrlt", "true");


;__ce.end(undefined);
