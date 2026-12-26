/*---
description: jint DateTests::ToUtcStringDoesNotExpandTheYear
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Date(-62198755200000).toUTCString()
;
checkEval(new Date(253402300800001).toUTCString(), "Sat, 01 Jan 10000 00:00:00 GMT");

;__ce.end(undefined);
