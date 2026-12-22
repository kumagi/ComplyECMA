/*---
description: jillclimb buffer_builtin::script::resize_index_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(1, { maxByteLength: 3 }), log = "";
try {
  b.resize(Infinity);
} catch (e) {
  if (e instanceof RangeError && b.byteLength === 1) log += "i";
}
var arg = {
  valueOf: function() {
    log += "v";
    b.transfer();
    return -1;
  },
};
try {
  new ArrayBuffer(1).resize(arg);
} catch (e) {
  if (e instanceof TypeError) log += "f";
}
try {
  b.resize(arg);
} catch (e) {
  if (e instanceof RangeError && b.detached) log += "r";
}
checkEval(log === "ifvr", "true");


;__ce.end(undefined);
