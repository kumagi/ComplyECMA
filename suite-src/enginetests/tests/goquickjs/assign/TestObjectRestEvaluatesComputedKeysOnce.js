/*---
description: go-quickjs TestObjectRestEvaluatesComputedKeysOnce
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []; function key(k) { log.push("key " + k); return k }
		var { [key("a")]: x, ...rest } = { a: 1, b: 2 };
		checkEval(log.join() + " " + JSON.stringify(rest) + " " + x, "key a {\"b\":2} 1");
});

testCase(1, function () {
var n = 0; var { [n++]: x, ...rest } = ["p", "q"]; checkEval(n + JSON.stringify(rest), "1{\"1\":\"q\"}");
});

;__ce.end(undefined);
