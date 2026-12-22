/*---
description: jillclimb proxy_call::metered_frames
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function target(n) {
  return n;
}
let p = target;
const handler = {};
for (let i = 0; i < 256; i++) p = new Proxy(p, handler);
let result;
try {
  result = p(7);
} catch (e) {
  result = 8;
}
checkEval(result, "7");


;__ce.end(undefined);
