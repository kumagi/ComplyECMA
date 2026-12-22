/*---
description: jillclimb typed_arguments::validate_before_conversion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const b = new ArrayBuffer(4, { maxByteLength: 4 });
const fixed = new Uint8Array(b, 2, 2);
let calls = 0;
const from = {
  valueOf() {
    ++calls;
    return 0;
  },
};
function rejected(receiver) {
  try {
    Uint8Array.prototype.indexOf.call(receiver, 0, from);
  } catch (e) {
    return e instanceof TypeError;
  }
  return false;
}
const invalid = rejected(null) && rejected(new Proxy(fixed, {}));
b.resize(3);
const short = rejected(fixed);
b.resize(4);
checkEval(invalid && short && calls === 0 && fixed.indexOf(0, from) === 0 && calls === 1, "true");


;__ce.end(undefined);
