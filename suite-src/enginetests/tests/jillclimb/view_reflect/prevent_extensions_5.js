/*---
description: jillclimb view_reflect::prevent_extensions_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(0);
var v = {
  toString: function() {
    throw 1;
  },
};
checkEval(Reflect.preventExtensions(a, v) && Object.preventExtensions(a, v) === a, "true");


;__ce.end(undefined);
