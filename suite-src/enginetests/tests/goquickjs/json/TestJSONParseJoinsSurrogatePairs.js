/*---
description: go-quickjs TestJSONParseJoinsSurrogatePairs
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var bs = String.fromCharCode(92), hi = String.fromCharCode(0xD83D), lo = String.fromCharCode(0xDE00), pair = hi + lo;
		  var a = JSON.parse('"' + bs + 'ud83d' + lo + '"'), b = JSON.parse('"' + hi + bs + 'ude00"');
		  [a === pair, b === pair, a.length, b.length, a.codePointAt(0), a.isWellFormed()].join()
;
var a = JSON.parse('{"' + bs + 'ud83d' + lo + '":1}'), b = JSON.parse('{"' + hi + bs + 'ude00":2}');
		  checkEval([a[pair], b[pair], Object.keys(a)[0] === pair, Object.keys(b)[0] === Object.keys(a)[0]].join(), "1,2,true,true");
var c = JSON.parse('"é' + bs + 'n' + hi + bs + 'ude00中' + bs + 'ud83d' + lo + 'x"');
		  checkEval([c === "é\n" + pair + "中" + pair + "x", c.length].join(), "true,8");
var d = JSON.parse('"' + bs + 'ud83d' + bs + 'n' + lo + '"'), e = JSON.parse('"' + hi + bs + 'u0041"');
		  checkEval([d.length, d.charCodeAt(0), d.charCodeAt(2), e.length, e.charCodeAt(0)].join(), "3,55357,56832,2,55357");
var f = JSON.parse('"' + bs + 'ud83d' + hi + lo + '"'), g = JSON.parse('"' + hi + hi + bs + 'ude00"');
		  checkEval([f === hi + pair, g === hi + pair].join(), "true,true");

;__ce.end(undefined);
