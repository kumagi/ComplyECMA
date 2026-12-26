/*---
description: jint DateTests::ToIsoStringOfAnExpandedYearParsesBack
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Date.parse(new Date(-62198755200000).toISOString())
;
checkEval(Date.parse(new Date(253402300800001).toISOString()), "253402300800001");

;__ce.end(undefined);
