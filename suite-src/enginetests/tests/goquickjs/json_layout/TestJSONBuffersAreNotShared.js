/*---
description: go-quickjs TestJSONBuffersAreNotShared
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = "x".repeat(200000), b = "y".repeat(200000);
		  var s = JSON.stringify(a), t = JSON.stringify(b), u = JSON.stringify("short");
		  checkEval([s.length, s[1], s[199999], t[1], u].join(), "200002,x,x,y,\"short\"");
});

testCase(1, function () {
var s = JSON.stringify("a".repeat(70000)), t = JSON.stringify("b".repeat(70000)); checkEval(s[5] + t[5] + s.length, "ab70002");
});

testCase(2, function () {
var parts = []; for (var i = 0; i < 40000; i++) parts.push("item" + i);
		  var s = JSON.stringify(parts), t = JSON.stringify(parts.slice().reverse());
		  checkEval([s.length, s.slice(0, 8), t.slice(0, 12), JSON.parse(s)[39999]].join(), "468891,[\"item0\",[\"item39999\",item39999");
});

testCase(3, function () {
var a = []; for (var i = 1; i <= 12; i++) a.push("z".repeat(1 << i), i); var s = JSON.stringify(a);
		  checkEval(s.length + "," + (JSON.parse(s)[22].length), "8254,4096");
});

testCase(4, function () {
var o = {a: [{b: [1]}]};
		  var x = JSON.stringify(o, null, 10), y = JSON.stringify(o), z = JSON.stringify(o, null, "--");
		  checkEval([x.length, y, z.length, z.split("\n")[3]].join("|"), "187|{\"a\":[{\"b\":[1]}]}|59|------\"b\": [");
});

testCase(5, function () {
(function () {return (0, eval)("var a = \"x\".repeat(200000), b = \"y\".repeat(200000);\n\t\t  var s = JSON.stringify(a), t = JSON.stringify(b), u = JSON.stringify(\"short\");\n\t\t  [s.length, s[1], s[199999], t[1], u].join()");})()
;
checkEval((function () {return (0, eval)("var s = JSON.stringify(\"a\".repeat(70000)), t = JSON.stringify(\"b\".repeat(70000)); s[5] + t[5] + s.length");})(), "ab70002");
checkEval((function () {return (0, eval)("var parts = []; for (var i = 0; i < 40000; i++) parts.push(\"item\" + i);\n\t\t  var s = JSON.stringify(parts), t = JSON.stringify(parts.slice().reverse());\n\t\t  [s.length, s.slice(0, 8), t.slice(0, 12), JSON.parse(s)[39999]].join()");})(), "468891,[\"item0\",[\"item39999\",item39999");
checkEval((function () {return (0, eval)("var a = []; for (var i = 1; i <= 12; i++) a.push(\"z\".repeat(1 << i), i); var s = JSON.stringify(a);\n\t\t  s.length + \",\" + (JSON.parse(s)[22].length)");})(), "8254,4096");
checkEval((function () {return (0, eval)("var o = {a: [{b: [1]}]};\n\t\t  var x = JSON.stringify(o, null, 10), y = JSON.stringify(o), z = JSON.stringify(o, null, \"--\");\n\t\t  [x.length, y, z.length, z.split(\"\\n\")[3]].join(\"|\")");})(), "187|{\"a\":[{\"b\":[1]}]}|59|------\"b\": [");
});

;__ce.end(undefined);
