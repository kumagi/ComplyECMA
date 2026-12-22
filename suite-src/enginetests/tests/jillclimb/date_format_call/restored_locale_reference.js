/*---
description: jillclimb date_format_call::restored_locale_reference
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var f = Intl.DateTimeFormat("de-AT-u-hc-h23", {
  timeZone: "UTC",
  hour: "numeric",
});
var display = f.format;
checkEval(f.resolvedOptions().locale, "de-AT-u-hc-h23");


;__ce.end(undefined);
