/*---
description: jint RegExpLegacyStaticsTests::AssigningAReadOnlyStaticDoesNothingOrThrowsInStrictMode
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/(z)/.exec('z'); RegExp.$1 = 'q'; RegExp.lastMatch = 'q'; RegExp.$1 + RegExp.lastMatch
;
checkEval(evalText("'use strict'; /(z)/.exec('z'); try { RegExp.$1 = 'q'; 'no throw' } catch (e) { e.constructor.name }"), "TypeError");

;__ce.end(undefined);
