/*---
description: jillclimb reflect_builtin::embedding::property_effects_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = 0;
let key = {};
let val = {};
let arr = [];
key.toString = function() {
  log = log * 10 + 1;
  return "length";
};
val.valueOf = function() {
  log = log * 10 + 3;
  return 2;
};
let attrs = {
  get value() {
    log = log * 10 + 2;
    return val;
  },
};
checkEval(Reflect.defineProperty(arr, key, attrs) && arr.length === 2 && log === 1233, "true");


;__ce.end(undefined);
