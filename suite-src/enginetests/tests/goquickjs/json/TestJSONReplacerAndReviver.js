/*---
description: go-quickjs TestJSONReplacerAndReviver
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify({a: 1, b: 2}, ["a"]), "{\"a\":1}");
});

testCase(1, function () {
checkEval(JSON.stringify({a: 1, b: 2}, ["b", "a"]), "{\"b\":2,\"a\":1}");
});

testCase(2, function () {
checkEval(JSON.stringify({a: 1, b: 2}, ["a", "a"]), "{\"a\":1}");
});

testCase(3, function () {
checkEval(JSON.stringify({1: "x"}, [1]), "{\"1\":\"x\"}");
});

testCase(4, function () {
checkEval(JSON.stringify({a: 1}, (k, v) => typeof v === "number" ? v * 2 : v), "{\"a\":2}");
});

testCase(5, function () {
var keys = []; JSON.stringify({a: {b: 1}}, (k, v) => { keys.push(k); return v; });
		  checkEval(keys.join("|"), "|a|b");
});

testCase(6, function () {
checkEval(JSON.stringify({a: 1, b: 2}, (k, v) => k === "a" ? undefined : v), "{\"b\":2}");
});

testCase(7, function () {
checkEval(JSON.stringify({toJSON: () => 42}), "42");
});

testCase(8, function () {
checkEval(JSON.stringify(new Date(0)), "\"1970-01-01T00:00:00.000Z\"");
});

testCase(9, function () {
checkEval(JSON.parse('{"a":1}', (k, v) => typeof v === "number" ? v + 1 : v).a + "", "2");
});

testCase(10, function () {
checkEval(JSON.stringify(JSON.parse('{"a":1,"b":2}', (k, v) => k === "a" ? undefined : v)), "{\"b\":2}");
});

testCase(11, function () {
checkEval(JSON.parse('[1,2,3]', (k, v) => typeof v === "number" ? v * 10 : v).join(","), "10,20,30");
});

testCase(12, function () {
var order = []; JSON.parse('{"a":{"b":1}}', function (k, v) { order.push(k); return v; });
		  checkEval(order.join("|"), "b|a|");
});

testCase(13, function () {
checkEval(JSON.stringify(new Number(1)) + "," + JSON.stringify(new String("s")), "1,\"s\"");
});

testCase(14, function () {
checkEval(JSON.stringify([new Boolean(true)]), "[true]");
});

testCase(15, function () {
checkEval(JSON.stringify(new Proxy({a: 1}, {})), "{\"a\":1}");
});

testCase(16, function () {
checkEval(JSON.stringify(new Proxy([1, 2], {})), "[1,2]");
});

testCase(17, function () {
checkEval(String(Array.isArray(new Proxy([], {}))), "true");
});

testCase(18, function () {
checkEval(JSON.stringify({a: 1}, null, 2), "{\n  \"a\": 1\n}");
});

testCase(19, function () {
checkEval(String(JSON.stringify({a: 1}, null, 100).length), "20");
});

testCase(20, function () {
checkEval(JSON.stringify({a: 1}, null, "ab"), "{\nab\"a\": 1\n}");
});

testCase(21, function () {
checkEval(String(JSON.stringify(undefined)) + "," + String(JSON.stringify(function () {})), "undefined,undefined");
});

testCase(22, function () {
checkEval(JSON.stringify([undefined, function () {}]), "[null,null]");
});

testCase(23, function () {
checkEval(JSON.stringify({a: undefined, b: function () {}, c: 1}), "{\"c\":1}");
});

;__ce.end(undefined);
