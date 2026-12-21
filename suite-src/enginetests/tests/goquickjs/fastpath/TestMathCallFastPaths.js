/*---
description: go-quickjs TestMathCallFastPaths
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([Math.floor(-1.5), Math.ceil(-0.5), Math.round(-2.5), Math.round(2.5), Math.sign(-0), Math.abs(-0),
		   Math.sqrt(-1), Math.trunc(-0.9), Math.fround(5.5), Math.floor(), Math.floor(NaN), Math.cbrt(27)]
		   .map(v => Object.is(v, -0) ? "-0" : String(v)).join(), "-2,-0,-2,3,-0,0,NaN,-0,5.5,NaN,NaN,3");
});

testCase(1, function () {
var log = [], o = {valueOf() { log.push("v"); return 4.5 }};
		  checkEval([Math.floor(o), Math.floor("7.9"), Math.floor.call(null, 2.5), Math.abs(-3, o), log.join("")].join(), "4,7,2,3,v");
});

testCase(3, function () {
checkEval([Math.max(1, 2), Math.min(1, 2), Math.max(-0, 0), Math.max(0, -0), Math.min(-0, 0), Math.min(0, -0),
		   Math.max(NaN, 1), Math.min(1, NaN), Math.max(), Math.min(), Math.max(3), Math.max(1, 5, 2), Math.min(2, "1")]
		   .map(v => Object.is(v, -0) ? "-0" : String(v)).join(), "2,1,0,0,-0,-0,NaN,NaN,-Infinity,Infinity,3,5,1");
});

;__ce.end(undefined);
