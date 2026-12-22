/*---
description: jillclimb typed_factory::aligned_offsets_preserve_conversion_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const b = new ArrayBuffer(0), d = new DataView(b), marker = {};
const arg = {
  valueOf() {
    throw marker;
  },
};
function observe(f) {
  try {
    f();
  } catch (e) {
    if (e === marker) return "m";
    if (e instanceof RangeError) return "r";
    throw e;
  }
  return "-";
}
function at(i) {
  return observe(() => new Uint8Array(b, i, arg))
    + observe(() => new Uint16Array(b, i, arg))
    + observe(() => new DataView(b, i, arg))
    + observe(() => d.setUint8(i, arg));
}
checkEval(at(-0.75) === "mmmm" && at(1) === "mrrm" && at(2) === "mmrm"
  && at(2 ** 53 - 1) === "mrrm" && at(2 ** 53) === "rrrr", "true");


;__ce.end(undefined);
