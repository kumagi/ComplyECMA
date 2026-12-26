/*---
description: jint RegExpTests::UnicodeCaseFoldingFindsAFoldingPartnerInsideALiteralPrefix
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify([/as/iu.exec('xxaſ')[0], /sa/iu.exec('xxſa')[0]]), "[\"aſ\",\"ſa\"]");

;__ce.end(undefined);
