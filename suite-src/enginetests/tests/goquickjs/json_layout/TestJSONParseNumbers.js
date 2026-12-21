/*---
description: go-quickjs TestJSONParseNumbers
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([Object.is(JSON.parse("-0"), -0), Object.is(JSON.parse("-0.0"), -0), Object.is(JSON.parse("0"), 0),
		   Object.is(JSON.parse("-0e5"), -0), Object.is(JSON.parse("[-0]")[0], -0), Object.is(JSON.parse("-1e-400"), -0)].join(), "true,true,true,true,true,true");
});

testCase(1, function () {
checkEval([JSON.parse("1e400"), JSON.parse("-1e400"), JSON.parse("1e-400"), JSON.parse("5e-324"),
		   JSON.parse("1.7976931348623157e308"), JSON.parse("9007199254740993"), JSON.parse("123456789012345678901234567890")].join(), "Infinity,-Infinity,0,5e-324,1.7976931348623157e+308,9007199254740992,1.2345678901234568e+29");
});

testCase(2, function () {
checkEval([JSON.parse("[1]")[0], JSON.parse("[1,22,333]")[2], JSON.parse('{"a":4444}').a, JSON.parse("55555"), JSON.parse(" 6 "),
		   JSON.parse("[123456789012345]")[0], JSON.parse("[1234567890123456]")[0], JSON.parse("[0.1]")[0], JSON.parse("[12.5]")[0]].join(), "1,333,4444,55555,6,123456789012345,1234567890123456,0.1,12.5");
});

testCase(3, function () {
var out = [];
		  for (var s of ["01", "-01", "1.", ".5", "-", "+1", "1e", "1e+", "1.e1", "00", "0x10", "1_000", "--1", "1 2", "[01]", "[1.]", '{"a":01}'])
		    try { JSON.parse(s); out.push("parsed " + s); } catch (e) { out.push(e.name); }
		  checkEval(new Set(out).size + out[0], "1SyntaxError");
});

testCase(4, function () {
(function () {return (0, eval)("[Object.is(JSON.parse(\"-0\"), -0), Object.is(JSON.parse(\"-0.0\"), -0), Object.is(JSON.parse(\"0\"), 0),\n\t\t   Object.is(JSON.parse(\"-0e5\"), -0), Object.is(JSON.parse(\"[-0]\")[0], -0), Object.is(JSON.parse(\"-1e-400\"), -0)].join()");})()
;
checkEval((function () {return (0, eval)("[JSON.parse(\"1e400\"), JSON.parse(\"-1e400\"), JSON.parse(\"1e-400\"), JSON.parse(\"5e-324\"),\n\t\t   JSON.parse(\"1.7976931348623157e308\"), JSON.parse(\"9007199254740993\"), JSON.parse(\"123456789012345678901234567890\")].join()");})(), "Infinity,-Infinity,0,5e-324,1.7976931348623157e+308,9007199254740992,1.2345678901234568e+29");
checkEval((function () {return (0, eval)("[JSON.parse(\"[1]\")[0], JSON.parse(\"[1,22,333]\")[2], JSON.parse('{\"a\":4444}').a, JSON.parse(\"55555\"), JSON.parse(\" 6 \"),\n\t\t   JSON.parse(\"[123456789012345]\")[0], JSON.parse(\"[1234567890123456]\")[0], JSON.parse(\"[0.1]\")[0], JSON.parse(\"[12.5]\")[0]].join()");})(), "1,333,4444,55555,6,123456789012345,1234567890123456,0.1,12.5");
checkEval((function () {return (0, eval)("var out = [];\n\t\t  for (var s of [\"01\", \"-01\", \"1.\", \".5\", \"-\", \"+1\", \"1e\", \"1e+\", \"1.e1\", \"00\", \"0x10\", \"1_000\", \"--1\", \"1 2\", \"[01]\", \"[1.]\", '{\"a\":01}'])\n\t\t    try { JSON.parse(s); out.push(\"parsed \" + s); } catch (e) { out.push(e.name); }\n\t\t  new Set(out).size + out[0]");})(), "1SyntaxError");
});

;__ce.end(undefined);
