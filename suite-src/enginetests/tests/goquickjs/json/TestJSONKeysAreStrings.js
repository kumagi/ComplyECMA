/*---
description: go-quickjs TestJSONKeysAreStrings
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify([1, 2], function (k, v) { return typeof k === "string" ? v : "BAD" }), "[1,2]");
});

testCase(1, function () {
var seen = []
		  JSON.stringify([1], function (k, v) { seen.push(typeof k); return v })
		  checkEval(seen.join(","), "string,string");
});

testCase(2, function () {
checkEval(JSON.parse("[1,2]", function (k, v) { return typeof k === "string" ? v : "BAD" })
		    .join(","), "1,2");
});

;__ce.end(undefined);
