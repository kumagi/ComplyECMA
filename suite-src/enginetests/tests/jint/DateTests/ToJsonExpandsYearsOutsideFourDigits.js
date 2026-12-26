/*---
description: jint DateTests::ToJsonExpandsYearsOutsideFourDigits
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Date(-62198755200000).toJSON()
;
checkEval(JSON.stringify(new Date(-62198755200000)), "\"-000001-01-01T00:00:00.000Z\"");
checkEval(JSON.stringify({ d: new Date(253402300800001) }), "{\"d\":\"+010000-01-01T00:00:00.001Z\"}");

;__ce.end(undefined);
