/*---
description: jillclimb array_edit::copies_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
try {
  [].with(0, 7);
} catch (e) {
  if (e instanceof RangeError) n++;
}
try {
  [1].with(Infinity, 7);
} catch (e) {
  if (e instanceof RangeError) n++;
}
try {
  Array.prototype.toReversed.call({
    length: 4294967296,
    get 0() {
      throw 9;
    },
  });
} catch (e) {
  if (e instanceof RangeError) n++;
}
checkEval(n === 3 && [1].with()[0] === undefined && [].toReversed().length === 0, "true");


;__ce.end(undefined);
