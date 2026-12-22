/*---
description: jillclimb compatibility::corpus::collisions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Each append preserves the empty string's digest but changes the length.
const step = "\u25ae\u2c3e";
let text = "";
for (let i = 0; i < 512; ++i) text += step;
const tail = text + "!";
const prefix = length => step.repeat(length);
checkEval(text.length === 1024 && tail.length === 1025, "true");


;__ce.end(undefined);
