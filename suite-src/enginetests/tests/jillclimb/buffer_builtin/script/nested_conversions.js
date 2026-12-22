/*---
description: jillclimb buffer_builtin::script::nested_conversions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 64,
  arg = {
    valueOf: function() {
      if (n) {
        n--;
        return new ArrayBuffer(arg).byteLength;
      }
      return 3;
    },
  };
checkEval(new ArrayBuffer(arg).byteLength === 3 && n === 0, "true");


;__ce.end(undefined);
