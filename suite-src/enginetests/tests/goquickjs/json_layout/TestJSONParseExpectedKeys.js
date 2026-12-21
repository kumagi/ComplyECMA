/*---
description: go-quickjs TestJSONParseExpectedKeys
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var bs = String.fromCharCode(92), q = String.fromCharCode(34);
		  var one = JSON.parse('{"a' + bs + bs + '":1}');
		  var two = JSON.parse('{"a' + bs + q + 'b":2}');
		  checkEval([Object.keys(one)[0].length, Object.keys(two)[0].length, Object.keys(two)[0] === "a" + q + "b"].join(), "2,3,true");
});

testCase(1, function () {
var a = JSON.parse('{"ab":1}'), b = JSON.parse('{"a' + String.fromCharCode(92) + 'x62":2}'.replace("x62", "u0062"));
		  checkEval(Object.keys(b)[0] + b.ab, "ab2");
});

testCase(2, function () {
var o = new Object(); o[Symbol("")] = 1; var p = JSON.parse('{"":2}');
		  checkEval(Object.getOwnPropertySymbols(p).length + "," + Object.keys(p).length + "," + p[""], "0,1,2");
});

testCase(3, function () {
var o = new Object(); Object.defineProperty(o, "hidden", {value: 1}); var p = JSON.parse('{"hidden":2}');
		  checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(p, "hidden")), "{\"value\":2,\"writable\":true,\"enumerable\":true,\"configurable\":true}");
});

testCase(4, function () {
var o = new Object(); Object.defineProperty(o, "acc", {get() { return 1; }, enumerable: true});
		  var p = JSON.parse('{"acc":2}'); checkEval(typeof Object.getOwnPropertyDescriptor(p, "acc").value, "number");
});

testCase(5, function () {
var hit = 0; Object.defineProperty(Object.prototype, "viaSetter", {set(v) { hit++; }, configurable: true});
		  var p = JSON.parse('{"viaSetter":1}'); delete Object.prototype.viaSetter; checkEval(hit + "," + p.viaSetter, "0,1");
});

testCase(6, function () {
var p = JSON.parse('{"__proto__":{"x":1},"y":2}');
		  checkEval([Object.getPrototypeOf(p) === Object.prototype, p.x === undefined, Object.keys(p).join("|")].join(), "true,true,__proto__|y");
});

testCase(7, function () {
checkEval(JSON.stringify(Object.keys(JSON.parse('{"b":1,"1":2,"a":3,"0":4}'))), "[\"0\",\"1\",\"b\",\"a\"]");
});

testCase(8, function () {
var a = JSON.parse('{"2":"x","1":"y"}'), b = JSON.parse('{"1":"y","2":"x"}');
		  checkEval(JSON.stringify(a) + JSON.stringify(b), "{\"1\":\"y\",\"2\":\"x\"}{\"1\":\"y\",\"2\":\"x\"}");
});

testCase(9, function () {
checkEval(JSON.parse('{"4294967294":1,"4294967295":2,"4294967296":3}')[4294967294], "1");
});

testCase(10, function () {
(function () {return (0, eval)("var bs = String.fromCharCode(92), q = String.fromCharCode(34);\n\t\t  var one = JSON.parse('{\"a' + bs + bs + '\":1}');\n\t\t  var two = JSON.parse('{\"a' + bs + q + 'b\":2}');\n\t\t  [Object.keys(one)[0].length, Object.keys(two)[0].length, Object.keys(two)[0] === \"a\" + q + \"b\"].join()");})()
;
checkEval((function () {return (0, eval)("var a = JSON.parse('{\"ab\":1}'), b = JSON.parse('{\"a' + String.fromCharCode(92) + 'x62\":2}'.replace(\"x62\", \"u0062\"));\n\t\t  Object.keys(b)[0] + b.ab");})(), "ab2");
checkEval((function () {return (0, eval)("var o = new Object(); o[Symbol(\"\")] = 1; var p = JSON.parse('{\"\":2}');\n\t\t  Object.getOwnPropertySymbols(p).length + \",\" + Object.keys(p).length + \",\" + p[\"\"]");})(), "0,1,2");
checkEval((function () {return (0, eval)("var o = new Object(); Object.defineProperty(o, \"hidden\", {value: 1}); var p = JSON.parse('{\"hidden\":2}');\n\t\t  JSON.stringify(Object.getOwnPropertyDescriptor(p, \"hidden\"))");})(), "{\"value\":2,\"writable\":true,\"enumerable\":true,\"configurable\":true}");
checkEval((function () {return (0, eval)("var o = new Object(); Object.defineProperty(o, \"acc\", {get() { return 1; }, enumerable: true});\n\t\t  var p = JSON.parse('{\"acc\":2}'); typeof Object.getOwnPropertyDescriptor(p, \"acc\").value");})(), "number");
checkEval((function () {return (0, eval)("var hit = 0; Object.defineProperty(Object.prototype, \"viaSetter\", {set(v) { hit++; }, configurable: true});\n\t\t  var p = JSON.parse('{\"viaSetter\":1}'); delete Object.prototype.viaSetter; hit + \",\" + p.viaSetter");})(), "0,1");
checkEval((function () {return (0, eval)("var p = JSON.parse('{\"__proto__\":{\"x\":1},\"y\":2}');\n\t\t  [Object.getPrototypeOf(p) === Object.prototype, p.x === undefined, Object.keys(p).join(\"|\")].join()");})(), "true,true,__proto__|y");
checkEval((function () {return (0, eval)("JSON.stringify(Object.keys(JSON.parse('{\"b\":1,\"1\":2,\"a\":3,\"0\":4}')))");})(), "[\"0\",\"1\",\"b\",\"a\"]");
checkEval((function () {return (0, eval)("var a = JSON.parse('{\"2\":\"x\",\"1\":\"y\"}'), b = JSON.parse('{\"1\":\"y\",\"2\":\"x\"}');\n\t\t  JSON.stringify(a) + JSON.stringify(b)");})(), "{\"1\":\"y\",\"2\":\"x\"}{\"1\":\"y\",\"2\":\"x\"}");
checkEval((function () {return (0, eval)("JSON.parse('{\"4294967294\":1,\"4294967295\":2,\"4294967296\":3}')[4294967294]");})(), "1");
});

;__ce.end(undefined);
