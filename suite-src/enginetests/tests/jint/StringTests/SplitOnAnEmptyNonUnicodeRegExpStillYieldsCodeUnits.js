/*---
description: jint StringTests::SplitOnAnEmptyNonUnicodeRegExpStillYieldsCodeUnits
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = '\u{1F600}'.split(/(?:)/); a.length + ':' + a[0].charCodeAt(0)
;
checkEval(JSON.stringify('abc'.split(/(?:)/)), "[\"a\",\"b\",\"c\"]");
checkEval(JSON.stringify('abc'.split(/(?:)/, 2)), "[\"a\",\"b\"]");
checkEval(JSON.stringify(RegExp.prototype[Symbol.split].call(/(?:)/, 'abc', 2)), "[\"a\",\"b\"]");

;__ce.end(undefined);
