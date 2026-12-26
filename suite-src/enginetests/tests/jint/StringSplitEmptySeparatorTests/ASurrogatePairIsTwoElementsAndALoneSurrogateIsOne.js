/*---
description: jint StringSplitEmptySeparatorTests::ASurrogatePairIsTwoElementsAndALoneSurrogateIsOne
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'a\u{1F600}b'.split('').length
;
var p = 'a\u{1F600}b'.split('');
checkEval([p[0], p[1].charCodeAt(0).toString(16), p[2].charCodeAt(0).toString(16), p[3]].join('|'), "a|d83d|de00|b");
var l = '\uDE00a\uD83D'.split('');
checkEval([l.length, l[0].charCodeAt(0).toString(16), l[1], l[2].charCodeAt(0).toString(16)].join('|'), "3|de00|a|d83d");
var s = 'x\u{1F600}\uD83D\uDE00y', parts = s.split('');
checkEval(parts.every(function (c, i) { return typeof c === 'string' && c.length === 1 && c === s[i]; }), "true");

;__ce.end(undefined);
