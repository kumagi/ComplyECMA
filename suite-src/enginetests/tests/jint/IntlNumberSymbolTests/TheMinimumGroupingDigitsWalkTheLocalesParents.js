/*---
description: jint IntlNumberSymbolTests::TheMinimumGroupingDigitsWalkTheLocalesParents
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Intl.NumberFormat('es-u-nu-latn').format(1234), "1234");

;__ce.end(undefined);
