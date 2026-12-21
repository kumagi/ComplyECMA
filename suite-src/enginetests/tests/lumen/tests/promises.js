/*---
description: lumen tests::promises
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(typeof Promise.resolve().then, "function");

;__ce.end(undefined);
