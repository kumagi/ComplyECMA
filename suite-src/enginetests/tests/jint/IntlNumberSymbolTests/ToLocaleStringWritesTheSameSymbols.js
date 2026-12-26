/*---
description: jint IntlNumberSymbolTests::ToLocaleStringWritesTheSameSymbols
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(1234.5).toLocaleString('ar')
;
checkEval((1234.5).toLocaleString('fa-IR-u-nu-latn'), "1,234.5");
checkEval((12345678901234567890n).toLocaleString('ar'), "12,345,678,901,234,567,890");

;__ce.end(undefined);
