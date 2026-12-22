/*---
description: jillclimb array_search::live_lookup_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let p = new Proxy(
  { length: 1 },
  {
    has() {
      return true;
    },
  },
);
Reflect.get = function() {
  throw 0;
};
Reflect.has = function() {
  throw 1;
};
checkEval(Array.prototype.indexOf.call(p, undefined) === 0, "true");


;__ce.end(undefined);
