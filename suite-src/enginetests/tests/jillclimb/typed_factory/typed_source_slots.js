/*---
description: jillclimb typed_factory::typed_source_slots
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let bits = new Uint32Array([0x7f800003]), src = new Float32Array(bits.buffer);
Object.defineProperty(src, Symbol.iterator, {
  get() {
    throw 5;
  },
});
Object.defineProperty(src, "length", {
  get() {
    throw 6;
  },
});
Object.defineProperty(src, "constructor", {
  get() {
    throw 7;
  },
});
let copy = new Float32Array(src), caught;
try {
  Float32Array.from(src);
} catch (e) {
  caught = e;
}
bits[0] = 0;
checkEval(new Uint32Array(copy.buffer)[0] === 0x7f800003 && caught === 5, "true");


;__ce.end(undefined);
