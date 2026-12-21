/*---
description: go-quickjs TestJSONReviverKeys
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var seen = []; JSON.parse('{"a":[10,{"b":20}],"c":30}', function (k, v, c) {
		    seen.push(typeof k + ":" + k + ":" + (c.source === undefined ? "-" : c.source)); return v; });
		  checkEval(seen.join(), "string:0:10,string:b:20,string:1:-,string:a:-,string:c:30,string::-");
});

testCase(1, function () {
checkEval(JSON.stringify(JSON.parse('{"a":1,"b":2,"c":3}', function (k, v) { if (k === "a") { delete this.b; this.d = 4; } return v; })), "{\"a\":1,\"c\":3,\"d\":4}");
});

testCase(2, function () {
checkEval(JSON.stringify(JSON.parse('{"a":1,"b":2}', function (k, v) { return k === "a" ? undefined : k === "b" ? v * 2 : v; })), "{\"b\":4}");
});

testCase(3, function () {
checkEval(JSON.stringify(JSON.parse('{"a":1,"b":2}', function (k, v) { if (k === "a") Object.freeze(this); return typeof v === "number" ? v + 1 : v; })), "{\"a\":1,\"b\":2}");
});

testCase(4, function () {
checkEval(JSON.stringify(JSON.parse('{"a":1,"b":2}', function (k, v) { if (k === "a") Object.defineProperty(this, "b", {writable: false, configurable: false, value: 2});
		   return typeof v === "number" ? v + 1 : v; })), "{\"a\":2,\"b\":2}");
});

testCase(5, function () {
var hit = 0; var o = JSON.parse('{"a":1,"b":2}', function (k, v) { if (k === "a") Object.defineProperty(this, "b", {get() { return 5; }, set(x) { hit++; }, configurable: true, enumerable: true});
		   return v; }); checkEval(hit + JSON.stringify(Object.getOwnPropertyDescriptor(o, "b")), "0{\"value\":5,\"writable\":true,\"enumerable\":true,\"configurable\":true}");
});

testCase(6, function () {
checkEval(JSON.stringify(JSON.parse('[1,[2,[3]]]', function (k, v) { return typeof v === "number" ? [v] : v; })), "[[1],[[2],[[3]]]]");
});

testCase(7, function () {
var seen = []; JSON.parse('[1,2,3]', function (k, v) { if (k === "0") this.length = 1; seen.push(k); return v; }); checkEval(seen.join(), "0,1,2,");
});

testCase(8, function () {
var seen = []; JSON.parse('{"1":"a","0":"b","x":"c"}', function (k, v) { seen.push(k); return v; }); checkEval(seen.join(), "0,1,x,");
});

testCase(9, function () {
(function () {return (0, eval)("var seen = []; JSON.parse('{\"a\":[10,{\"b\":20}],\"c\":30}', function (k, v, c) {\n\t\t    seen.push(typeof k + \":\" + k + \":\" + (c.source === undefined ? \"-\" : c.source)); return v; });\n\t\t  seen.join()");})()
;
checkEval((function () {return (0, eval)("JSON.stringify(JSON.parse('{\"a\":1,\"b\":2,\"c\":3}', function (k, v) { if (k === \"a\") { delete this.b; this.d = 4; } return v; }))");})(), "{\"a\":1,\"c\":3,\"d\":4}");
checkEval((function () {return (0, eval)("JSON.stringify(JSON.parse('{\"a\":1,\"b\":2}', function (k, v) { return k === \"a\" ? undefined : k === \"b\" ? v * 2 : v; }))");})(), "{\"b\":4}");
checkEval((function () {return (0, eval)("JSON.stringify(JSON.parse('{\"a\":1,\"b\":2}', function (k, v) { if (k === \"a\") Object.freeze(this); return typeof v === \"number\" ? v + 1 : v; }))");})(), "{\"a\":1,\"b\":2}");
checkEval((function () {return (0, eval)("JSON.stringify(JSON.parse('{\"a\":1,\"b\":2}', function (k, v) { if (k === \"a\") Object.defineProperty(this, \"b\", {writable: false, configurable: false, value: 2});\n\t\t   return typeof v === \"number\" ? v + 1 : v; }))");})(), "{\"a\":2,\"b\":2}");
checkEval((function () {return (0, eval)("var hit = 0; var o = JSON.parse('{\"a\":1,\"b\":2}', function (k, v) { if (k === \"a\") Object.defineProperty(this, \"b\", {get() { return 5; }, set(x) { hit++; }, configurable: true, enumerable: true});\n\t\t   return v; }); hit + JSON.stringify(Object.getOwnPropertyDescriptor(o, \"b\"))");})(), "0{\"value\":5,\"writable\":true,\"enumerable\":true,\"configurable\":true}");
checkEval((function () {return (0, eval)("JSON.stringify(JSON.parse('[1,[2,[3]]]', function (k, v) { return typeof v === \"number\" ? [v] : v; }))");})(), "[[1],[[2],[[3]]]]");
checkEval((function () {return (0, eval)("var seen = []; JSON.parse('[1,2,3]', function (k, v) { if (k === \"0\") this.length = 1; seen.push(k); return v; }); seen.join()");})(), "0,1,2,");
checkEval((function () {return (0, eval)("var seen = []; JSON.parse('{\"1\":\"a\",\"0\":\"b\",\"x\":\"c\"}', function (k, v) { seen.push(k); return v; }); seen.join()");})(), "0,1,x,");
});

;__ce.end(undefined);
