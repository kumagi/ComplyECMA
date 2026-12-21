/*---
description: duk regexp/test-regexp-charclass-canon-misc.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-regexp.js]
flags: [noStrict]
---*/
/*@include util-regexp.js@*/

/*===
F65536
T65536
T65535 F1
F1 T65535
===*/

print(RegExpUtil.getRegExpSingleCharMatches(/[]/));
print(RegExpUtil.getRegExpSingleCharMatches(/[\u0000-\uffff]/));
print(RegExpUtil.getRegExpSingleCharMatches(/[\u0000-\ufffe]/));
print(RegExpUtil.getRegExpSingleCharMatches(/[\u0001-\uffff]/));


;__ce.end("F65536\nT65536\nT65535 F1\nF1 T65535\n");
