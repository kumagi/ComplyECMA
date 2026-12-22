/*---
description: jillclimb uint8_builtin::script::malformed_suffix
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = Uint8Array.fromBase64("AAAAAA==");
var n = 0;
try {
  a.setFromHex("12xx");
} catch (e) {
  if (e instanceof SyntaxError) n++;
}
var first = a.at(0);
try {
  a.setFromBase64("AQID?");
} catch (e) {
  if (e instanceof SyntaxError) n++;
}
checkEval(n === 2 && first === 18 && a.toHex() === "01020300", "true");


;__ce.end(undefined);
