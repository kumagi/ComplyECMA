/*---
description: js_interpreter date_object::Date_UTC_preserves_floating_point_cancellation_precision
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Date.UTC(1970, 0, 213503982336, 0, 0, 0, -18446744073709552000), "34447360");

;__ce.end(undefined);
