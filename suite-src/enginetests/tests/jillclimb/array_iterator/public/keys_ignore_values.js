/*---
description: jillclimb array_iterator::public::keys_ignore_values
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let source = { length: 1 };
Object.defineProperty(source, "0", {
  get: function() {
    throw 9;
  },
});
let it = Array.prototype.keys.call(source);
let first = it.next().value;
source.length = 2;
checkEval(first === 0 && it.next().value === 1 && it.next().done, "true");


;__ce.end(undefined);
