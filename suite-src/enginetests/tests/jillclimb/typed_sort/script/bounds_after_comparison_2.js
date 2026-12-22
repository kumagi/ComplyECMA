/*---
description: jillclimb typed_sort::script::bounds_after_comparison_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = Uint8Array.fromHex("0201"), moved;
var r = a.sort(function(x, y) {
  moved = a.buffer.transfer();
  return x - y;
});
checkEval(r === a && a.length === 0 && new Uint8Array(moved).toHex() === "0201", "true");


;__ce.end(undefined);
