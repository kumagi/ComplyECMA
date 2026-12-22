/*---
description: jillclimb number_format_call::abrupt_completions_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
new Intl.PluralRules("en", { compactDisplay: "bad" });

});

;__ce.end(undefined);
