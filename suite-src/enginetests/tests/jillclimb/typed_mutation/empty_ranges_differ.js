/*---
description: jillclimb typed_mutation::empty_ranges_differ
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function invalidated(fill, end) {
  let b = new ArrayBuffer(2), a = new Uint8Array(b);
  let last = {
    valueOf() {
      b.transfer();
      return end;
    },
  };
  try {
    if (fill) a.fill(0, 0, last);
    else a.copyWithin(0, 0, last);
  } catch (e) {
    return e instanceof TypeError;
  }
  return false;
}
checkEval(invalidated(true, 0) && !invalidated(false, 0) && invalidated(false, 1), "true");


;__ce.end(undefined);
