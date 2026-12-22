/*---
description: jillclimb number_format_call::abrupt_completions_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Intl.PluralRules.prototype.resolvedOptions();

});

;__ce.end(undefined);
