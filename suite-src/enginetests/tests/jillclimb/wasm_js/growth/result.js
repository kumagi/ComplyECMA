/*---
description: jillclimb wasm_js::growth::result
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let result;
try {
  result = x.next() === 1n ? 1 : 0;
} catch (error) {
  result = error === null && x.next() === 2n ? 2 : 0;
}
checkEval(result, "0");


;__ce.end(undefined);
