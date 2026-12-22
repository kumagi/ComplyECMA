/*---
description: jillclimb string_builtin::public::raw_nested_calls
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const join = String.raw.bind(null), symbol = Symbol();
let reads = 0, caught = false;
const raw = {
  length: 2,
  0: "[",
  get 1() {
    reads++;
    return "]";
  },
};
try {
  join({ raw }, symbol);
} catch (e) {
  caught = e instanceof TypeError;
}
const part = {
  toString() {
    return Reflect.apply(String.raw, null, [
      { raw: "\ud800\udc00" },
      0,
      symbol,
    ]);
  },
};
checkEval(caught && join({ raw }, part) === "[\ud8000\udc00]" && reads === 1, "true");


;__ce.end(undefined);
