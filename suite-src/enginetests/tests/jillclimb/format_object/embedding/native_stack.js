/*---
description: jillclimb format_object::embedding::native_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var fmt = Intl.NumberFormat("en-u-nu-mathbold", {
  minimumFractionDigits: 100,
  style: "percent",
  useGrouping: false,
});
var inner = Intl.NumberFormat().format;
var depth = 0;
var item = {
  valueOf: function() {
    depth = depth + 1;
    if (depth < 350) return inner(item);
    return 1;
  },
};
var range = fmt.formatRange("1e308", "1.5e308");
checkEval(range.length === 1651
  && range === fmt.format("1e308") + " – " + fmt.format("1.5e308")
  && inner(item) === "1" && depth === 350, "true");


;__ce.end(undefined);
