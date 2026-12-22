/*---
description: jillclimb format_object::embedding::range_conversion_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var fmt = Intl.NumberFormat("en", { useGrouping: false });
var log = "";
var start = {};
start[Symbol.toPrimitive] = function(hint) {
  log = log + hint;
  return "9007199254740993";
};
var end = {
  valueOf: function() {
    log = log + "end";
    return 2;
  },
};
var result = fmt.formatRange(start, end);
checkEval(log === "numberend" && result === "9007199254740993–2"
  && fmt.format(start) === "9007199254740993", "true");


;__ce.end(undefined);
