/*---
description: jillclimb host::functions::forwarded_call
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function read(x, y) {
  "use strict";
  return this.base + x + y;
}
const object = { base: 6 };
const has = Object.prototype.hasOwnProperty;
if (!has.call(object, "base")) throw 1;
checkEval(read.call.call(read, object, 10, 18), "34");


;__ce.end(undefined);
