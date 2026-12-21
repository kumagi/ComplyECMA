/*---
description: go-quickjs TestTypedArrayFromArrayLikeOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []; var src = { get length() { log.push("length"); return 2 },
		    get 0() { log.push("0"); return 1 }, get 1() { log.push("1"); return 2 } };
		  var r = Uint8Array.from.call(function (n) { log.push("new " + n); return new Uint8Array(n) }, src, x => x * 10);
		  checkEval(log.join() + "|" + [...r], "length,new 2,0,1|10,20");
});

testCase(1, function () {
checkEval([...Uint8Array.from(new Set([1, 2])), ...Uint8Array.from("12")].join(), "1,2,1,2");
});

;__ce.end(undefined);
