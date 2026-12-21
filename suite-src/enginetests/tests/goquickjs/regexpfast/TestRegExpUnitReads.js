/*---
description: go-quickjs TestRegExpUnitReads
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var s = "a\u{1F600}b\uD83Dc\uDE00d"
		  checkEval(JSON.stringify([
		    s.match(/\u{1F600}/u).index, s.match(/\uD83D/).index, s.match(/\uD83D/u).index,
		    s.match(/\uDE00/).index, s.match(/\uDE00/u).index,
		    s.match(/./gu).length, s.match(/./g).length,
		    s.match(/b.c/u)?.[0].length, s.match(/[a-d]/g).join(""),
		    s.match(/(?<=\u{1F600})b/u).index, s.match(/(?<=\uDE00)b/).index,
		  ]), "[1,1,4,2,6,7,8,3,\"abcd\",3,3]");
});

testCase(1, function () {
checkEval(JSON.stringify([
		    "xAbCx".match(/abc/i).index, "xKx".match(/k/iu)?.index ?? null, "xKx".match(/k/i),
		    "a-b_c".replace(/[\w]/g, "."), "é1".match(/\w/).index, "ſ".match(/s/iu)?.index ?? null,
		    "aaab".match(/a+b/).index, "abcabd".match(/ab(?!c)/).index,
		  ]), "[1,1,null,\".-...\",1,0,0,3]");
});

;__ce.end(undefined);
