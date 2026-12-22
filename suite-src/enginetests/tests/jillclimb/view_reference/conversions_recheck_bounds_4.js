/*---
description: jillclimb view_reference::conversions_recheck_bounds_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int16Array(1);
var order = "";
var k = {
  toString: function() {
    order += "k";
    return "0";
  },
};
var v = {
  valueOf: function() {
    order += "v";
    return 7;
  },
};
a[k] = v;
checkEval(order === "kv" && a[0] === 7, "true");


;__ce.end(undefined);
