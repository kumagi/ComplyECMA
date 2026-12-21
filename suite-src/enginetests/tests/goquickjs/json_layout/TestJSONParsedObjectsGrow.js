/*---
description: go-quickjs TestJSONParsedObjectsGrow
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var out = [];
		  for (var n = 1; n <= 12; n++) {
		    var pairs = [];
		    for (var i = 0; i < n; i++) pairs.push('"p' + i + '":' + i);
		    var text = "{" + pairs.join() + "}";
		    var a = JSON.parse(text), b = JSON.parse(text);
		    a.extra = 1; delete a.p0;
		    var sum = 0;
		    for (var i = 0; i < n; i++) sum += b["p" + i];
		    out.push(Object.keys(a).length + ":" + Object.keys(b).length + ":" + sum);
		  }
		  checkEval(out.join(), "1:1:0,2:2:1,3:3:3,4:4:6,5:5:10,6:6:15,7:7:21,8:8:28,9:9:36,10:10:45,11:11:55,12:12:66");
});

testCase(1, function () {
var a = JSON.parse('[{"a":1,"b":2},{"a":3,"b":4}]'); Object.freeze(a[0]); a[1].a = 5;
		  "use strict"; a[0].a = 9; checkEval(JSON.stringify(a), "[{\"a\":1,\"b\":2},{\"a\":5,\"b\":4}]");
});

testCase(2, function () {
function rd(o) { return o.a + o.b; }
		  var s = 0, a = JSON.parse('[{"a":1,"b":2},{"a":3,"b":4}]');
		  for (var i = 0; i < 2000; i++) s += rd(a[i & 1]) + rd({a: 1, b: 1});
		  checkEval(s, "14000");
});

testCase(3, function () {
var s = JSON.parse('["abc"]')[0]; var t = s; s += "x"; s += "y"; checkEval(t + s + s.length, "abcabcxy5");
});

testCase(4, function () {
var big = "{" + Array.from({length: 2000}, (_, i) => '"k' + i + '":' + i).join() + "}";
		  var o = JSON.parse(big), p = JSON.parse(big); checkEval(p.k1999 + "," + Object.keys(o).length + "," + o.k1500, "1999,2000,1500");
});

testCase(5, function () {
var o = JSON.parse('{}'); o.a = 1; o.b = 2; o.c = 3; o.d = 4; checkEval(JSON.stringify(o), "{\"a\":1,\"b\":2,\"c\":3,\"d\":4}");
});

testCase(6, function () {
(function () {return (0, eval)("var out = [];\n\t\t  for (var n = 1; n <= 12; n++) {\n\t\t    var pairs = [];\n\t\t    for (var i = 0; i < n; i++) pairs.push('\"p' + i + '\":' + i);\n\t\t    var text = \"{\" + pairs.join() + \"}\";\n\t\t    var a = JSON.parse(text), b = JSON.parse(text);\n\t\t    a.extra = 1; delete a.p0;\n\t\t    var sum = 0;\n\t\t    for (var i = 0; i < n; i++) sum += b[\"p\" + i];\n\t\t    out.push(Object.keys(a).length + \":\" + Object.keys(b).length + \":\" + sum);\n\t\t  }\n\t\t  out.join()");})()
;
checkEval((function () {return (0, eval)("var a = JSON.parse('[{\"a\":1,\"b\":2},{\"a\":3,\"b\":4}]'); Object.freeze(a[0]); a[1].a = 5;\n\t\t  \"use strict\"; a[0].a = 9; JSON.stringify(a)");})(), "[{\"a\":1,\"b\":2},{\"a\":5,\"b\":4}]");
checkEval((function () {return (0, eval)("function rd(o) { return o.a + o.b; }\n\t\t  var s = 0, a = JSON.parse('[{\"a\":1,\"b\":2},{\"a\":3,\"b\":4}]');\n\t\t  for (var i = 0; i < 2000; i++) s += rd(a[i & 1]) + rd({a: 1, b: 1});\n\t\t  s");})(), "14000");
checkEval((function () {return (0, eval)("var s = JSON.parse('[\"abc\"]')[0]; var t = s; s += \"x\"; s += \"y\"; t + s + s.length");})(), "abcabcxy5");
checkEval((function () {return (0, eval)("var big = \"{\" + Array.from({length: 2000}, (_, i) => '\"k' + i + '\":' + i).join() + \"}\";\n\t\t  var o = JSON.parse(big), p = JSON.parse(big); p.k1999 + \",\" + Object.keys(o).length + \",\" + o.k1500");})(), "1999,2000,1500");
checkEval((function () {return (0, eval)("var o = JSON.parse('{}'); o.a = 1; o.b = 2; o.c = 3; o.d = 4; JSON.stringify(o)");})(), "{\"a\":1,\"b\":2,\"c\":3,\"d\":4}");
});

;__ce.end(undefined);
