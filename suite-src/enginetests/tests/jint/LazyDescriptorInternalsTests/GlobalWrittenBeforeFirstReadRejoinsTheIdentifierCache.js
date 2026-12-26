/*---
description: jint LazyDescriptorInternalsTests::GlobalWrittenBeforeFirstReadRejoinsTheIdentifierCache
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
value = 'written';
;
checkEval(value, "written");

;__ce.end(undefined);
