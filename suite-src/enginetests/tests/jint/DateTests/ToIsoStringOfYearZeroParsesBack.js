/*---
description: jint DateTests::ToIsoStringOfYearZeroParsesBack
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Date.parse(new Date(-62167219200000).toISOString())
;
checkEval(Date.parse(new Date(-62135596800001).toISOString()), "-62135596800001");

;__ce.end(undefined);
