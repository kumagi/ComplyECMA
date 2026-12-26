/*---
description: jint DateTests::ToIsoStringWorksOnBothSidesOfTheDateTimeUpperBound
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Date(253402300799998).toISOString()
;
checkEval(new Date(253402300799999).toISOString(), "9999-12-31T23:59:59.999Z");

;__ce.end(undefined);
