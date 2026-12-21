/*---
description: go-quickjs TestJSONParseDuplicateKeys
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(JSON.parse('{"a":1,"b":2,"a":3}')), "{\"a\":3,\"b\":2}");
});

testCase(1, function () {
checkEval(JSON.stringify(JSON.parse('[{"a":1,"b":2},{"a":1,"b":2,"a":3},{"b":1,"a":2,"b":3},{"a":1,"a":2}]')), "[{\"a\":1,\"b\":2},{\"a\":3,\"b\":2},{\"b\":3,\"a\":2},{\"a\":2}]");
});

testCase(2, function () {
checkEval(JSON.stringify(JSON.parse('{"x":{"a":1,"a":{"b":1,"b":2}}}')), "{\"x\":{\"a\":{\"b\":2}}}");
});

testCase(3, function () {
var t = '{"k0":0,"k1":1,"k2":2,"k3":3,"k4":4,"k5":5,"k6":6,"k7":7,"k8":8,"k9":9,"k10":10}'; JSON.parse(t); var d = t.slice(0, -1) + ',"k3":"again"}';
		  var p = JSON.parse(d); checkEval(p.k3 + "," + Object.keys(p).length + "," + p.k10, "again,11,10");
});

testCase(4, function () {
var o = JSON.parse('{"a":1,"a":2,"b":3,"c":4,"a":5}'); o.d = 6; checkEval(JSON.stringify(o), "{\"a\":5,\"b\":3,\"c\":4,\"d\":6}");
});

testCase(5, function () {
(function () {return (0, eval)("JSON.stringify(JSON.parse('{\"a\":1,\"b\":2,\"a\":3}'))");})()
;
checkEval((function () {return (0, eval)("JSON.stringify(JSON.parse('[{\"a\":1,\"b\":2},{\"a\":1,\"b\":2,\"a\":3},{\"b\":1,\"a\":2,\"b\":3},{\"a\":1,\"a\":2}]'))");})(), "[{\"a\":1,\"b\":2},{\"a\":3,\"b\":2},{\"b\":3,\"a\":2},{\"a\":2}]");
checkEval((function () {return (0, eval)("JSON.stringify(JSON.parse('{\"x\":{\"a\":1,\"a\":{\"b\":1,\"b\":2}}}'))");})(), "{\"x\":{\"a\":{\"b\":2}}}");
checkEval((function () {return (0, eval)("var t = '{\"k0\":0,\"k1\":1,\"k2\":2,\"k3\":3,\"k4\":4,\"k5\":5,\"k6\":6,\"k7\":7,\"k8\":8,\"k9\":9,\"k10\":10}'; JSON.parse(t); var d = t.slice(0, -1) + ',\"k3\":\"again\"}';\n\t\t  var p = JSON.parse(d); p.k3 + \",\" + Object.keys(p).length + \",\" + p.k10");})(), "again,11,10");
checkEval((function () {return (0, eval)("var o = JSON.parse('{\"a\":1,\"a\":2,\"b\":3,\"c\":4,\"a\":5}'); o.d = 6; JSON.stringify(o)");})(), "{\"a\":5,\"b\":3,\"c\":4,\"d\":6}");
});

;__ce.end(undefined);
