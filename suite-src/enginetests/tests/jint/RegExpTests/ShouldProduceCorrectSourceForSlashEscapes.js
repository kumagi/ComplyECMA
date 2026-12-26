/*---
description: jint RegExpTests::ShouldProduceCorrectSourceForSlashEscapes
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(/\/\//.source
, "\\/\\/");

;__ce.end(undefined);
