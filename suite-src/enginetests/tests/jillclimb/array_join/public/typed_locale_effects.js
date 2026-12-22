/*---
description: jillclimb array_join::public::typed_locale_effects
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int8Array([1, 2, 3]), opts = {}, n = 0;
Number.prototype.toLocaleString = function(lang, o) {
  "use strict";
  if (o !== opts || lang !== "en" || typeof this !== "number") throw 42;
  if (++n === 1) a[1] = 8;
  else a.buffer.transfer();
  return this;
};
checkEval(a.toLocaleString("en", opts) === "1,8," && n === 2, "true");


;__ce.end(undefined);
