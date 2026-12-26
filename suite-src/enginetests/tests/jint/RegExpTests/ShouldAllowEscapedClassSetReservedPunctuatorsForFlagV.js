/*---
description: jint RegExpTests::ShouldAllowEscapedClassSetReservedPunctuatorsForFlagV
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new RegExp('[\\!\\#\\%\\&\\,\\-\\:\\;\\<\\=\\>\\@\\`\\~]{14}', 'v').test('!#%&,-:;<=>@`~'), "true");

;__ce.end(undefined);
