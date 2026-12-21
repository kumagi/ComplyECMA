/*---
description: go-quickjs TestJSONStringifyLengths
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var e = String.fromCharCode(0xE9), h = String.fromCharCode(0xD83D), l = String.fromCharCode(0xDE00);
		  var t = JSON.stringify({a: e, b: [e + e, h + l, h, l + h]});
		  var ok = true;
		  for (var i = 0; i < t.length; i++) ok = ok && t[i] !== undefined;
		  checkEval([t.length, t.charCodeAt(t.length - 1), ok, t.isWellFormed()].join(), "49,125,true,true");
});

testCase(1, function () {
var t = JSON.stringify(String.fromCharCode(0xD83D)); checkEval([t, t.length, t === String.fromCharCode(34) + String.fromCharCode(92) + "ud83d" + String.fromCharCode(34)].join(), "\"\\ud83d\",8,true");
});

testCase(2, function () {
var k = String.fromCharCode(0x4E2D); var o = {}; o[k] = k + k; var t = JSON.stringify(o); checkEval([t.length, t.indexOf(":")].join(), "10,4");
});

testCase(3, function () {
var i = String.fromCharCode(0x2192); var t = JSON.stringify([1], null, i); checkEval([t.length, t.charCodeAt(2)].join(), "6,8594");
});

testCase(4, function () {
var r = JSON.rawJSON('"' + String.fromCharCode(0xE9) + '"'); var t = JSON.stringify([r]); checkEval([t.length, t.charCodeAt(2)].join(), "5,233");
});

testCase(5, function () {
checkEval(JSON.stringify("abc").length + "," + JSON.stringify(["x"]).length, "5,5");
});

testCase(6, function () {
var k = String.fromCharCode(0x4E2D); var o = {}; o[k] = undefined; o.a = 1; var t = JSON.stringify(o); checkEval([t, t.length].join(), "{\"a\":1},7");
});

testCase(7, function () {
(function () {return (0, eval)("var e = String.fromCharCode(0xE9), h = String.fromCharCode(0xD83D), l = String.fromCharCode(0xDE00);\n\t\t  var t = JSON.stringify({a: e, b: [e + e, h + l, h, l + h]});\n\t\t  var ok = true;\n\t\t  for (var i = 0; i < t.length; i++) ok = ok && t[i] !== undefined;\n\t\t  [t.length, t.charCodeAt(t.length - 1), ok, t.isWellFormed()].join()");})()
;
checkEval((function () {return (0, eval)("var t = JSON.stringify(String.fromCharCode(0xD83D)); [t, t.length, t === String.fromCharCode(34) + String.fromCharCode(92) + \"ud83d\" + String.fromCharCode(34)].join()");})(), "\"\\ud83d\",8,true");
checkEval((function () {return (0, eval)("var k = String.fromCharCode(0x4E2D); var o = {}; o[k] = k + k; var t = JSON.stringify(o); [t.length, t.indexOf(\":\")].join()");})(), "10,4");
checkEval((function () {return (0, eval)("var i = String.fromCharCode(0x2192); var t = JSON.stringify([1], null, i); [t.length, t.charCodeAt(2)].join()");})(), "6,8594");
checkEval((function () {return (0, eval)("var r = JSON.rawJSON('\"' + String.fromCharCode(0xE9) + '\"'); var t = JSON.stringify([r]); [t.length, t.charCodeAt(2)].join()");})(), "5,233");
checkEval((function () {return (0, eval)("JSON.stringify(\"abc\").length + \",\" + JSON.stringify([\"x\"]).length");})(), "5,5");
checkEval((function () {return (0, eval)("var k = String.fromCharCode(0x4E2D); var o = {}; o[k] = undefined; o.a = 1; var t = JSON.stringify(o); [t, t.length].join()");})(), "{\"a\":1},7");
});

;__ce.end(undefined);
