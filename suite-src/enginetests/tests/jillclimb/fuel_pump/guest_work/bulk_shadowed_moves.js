/*---
description: jillclimb fuel_pump::guest_work::bulk_shadowed_moves
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const text = "s".repeat(256);
let previous = Object.prototype;
for (let i = 0; i < 128; ++i) {
  const boxed = new String(text);
  Object.setPrototypeOf(boxed, previous);
  previous = boxed;
}
Number.prototype.length = 128 * text.length;
Number.prototype[Number.prototype.length - 1] = "last";
Object.defineProperty(Number.prototype, Number.prototype.length, {
  value: "blocked",
});
Object.setPrototypeOf(Number.prototype, previous);
let failures = 0;
try {
  Array.prototype.shift.call(1);
} catch (e) {
  if (e instanceof TypeError) ++failures;
}
try {
  Array.prototype.unshift.call(1, "x");
} catch (e) {
  if (e instanceof TypeError) ++failures;
}
checkEval(failures === 2, "true");


;__ce.end(undefined);
