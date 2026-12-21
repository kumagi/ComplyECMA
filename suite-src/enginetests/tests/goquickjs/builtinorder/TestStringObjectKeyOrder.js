/*---
description: go-quickjs TestStringObjectKeyOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var s = new String("abc"); s[5] = 1
		  checkEval(Object.getOwnPropertyNames(s).join(","), "0,1,2,5,length");
});

testCase(1, function () {
var s = new String("ab"); s.x = 1; s[9] = 2
		  checkEval(Object.getOwnPropertyNames(s).join(","), "0,1,9,length,x");
});

testCase(2, function () {
checkEval(Object.getOwnPropertyNames(new String("")).join(","), "length");
});

testCase(3, function () {
checkEval(Object.keys(new String("ab")).join(","), "0,1");
});

;__ce.end(undefined);
