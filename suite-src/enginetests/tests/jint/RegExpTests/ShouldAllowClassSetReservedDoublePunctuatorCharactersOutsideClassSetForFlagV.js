/*---
description: jint RegExpTests::ShouldAllowClassSetReservedDoublePunctuatorCharactersOutsideClassSetForFlagV
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new RegExp('&&!!##%%,,::;;<<==>>@@``~~', 'v').test('&&!!##%%,,::;;<<==>>@@``~~'), "true");

;__ce.end(undefined);
