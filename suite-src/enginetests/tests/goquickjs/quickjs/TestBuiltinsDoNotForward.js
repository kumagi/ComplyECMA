/*---
description: go-quickjs TestBuiltinsDoNotForward
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
Date.prototype.getFullYear = () => 42; Date.prototype.setFullYear = () => 42;
			var d = new Date(2000, 0, 1); checkEval([d.getYear(), d.setYear(99) === new Date(1999, 0, 1).getTime(), d.getYear()].join(), "100,true,99");
});

testCase(3, function () {
checkEval([new Date(NaN).getYear(), new Date(1899, 5).getYear(), new Date(NaN).setYear(5) === new Date(1905, 0, 1).getTime()].join(), "NaN,-1,true");
});

testCase(6, function () {
Array.prototype.sort = function () { return "replaced" }; checkEval([3, 1, 2].toSorted().join() + " " + [3, 1, 2].toSorted((a, b) => b - a).join(), "1,2,3 3,2,1");
});

testCase(7, function () {
checkEval([, 2, undefined, 1].toSorted().map(String).join(), "1,2,undefined,undefined");
});

;__ce.end(undefined);
