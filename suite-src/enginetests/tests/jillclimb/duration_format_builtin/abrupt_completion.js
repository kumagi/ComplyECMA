/*---
description: jillclimb duration_format_builtin::abrupt_completion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const f = new Intl.DurationFormat();
const marker = {};
checkEval(true, "true");


;__ce.end(undefined);
