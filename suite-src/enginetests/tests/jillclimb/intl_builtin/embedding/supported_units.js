/*---
description: jillclimb intl_builtin::embedding::supported_units
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const units = Intl.supportedValuesOf("unit");
const other = Intl.supportedValuesOf("unit");
units[1] = "replaced";
checkEval(units !== other && units.length === 45
  && units[0] === "acre" && units[44] === "year" && other[1] === "bit", "true");


;__ce.end(undefined);
