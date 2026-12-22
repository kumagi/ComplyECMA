/*---
description: jillclimb fuel_pump::guest_work::character_shared
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const args = Array(1024).fill("0".repeat(16384) + "65");
const expected = "A".repeat(args.length);
checkEval(String.fromCharCode(...args) === expected
  && String.fromCodePoint(...args) === expected, "true");


;__ce.end(undefined);
