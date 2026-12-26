/*---
description: jint RegExpTimeoutTests::TheDefaultEngineRunsEverySearchUnderTenSeconds
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(/^(a+)+b$/.test('aaab'), "true");

;__ce.end(undefined);
