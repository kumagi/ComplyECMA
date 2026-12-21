/*---
description: go-quickjs TestConditionalBranchAllowsIn
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 0, m = 0
		  for (true ? "" in (n++, {}) : m++; false; ) ;
		  checkEval([n, m].join(","), "1,0");
});

testCase(1, function () {
var o = {a: 1}; checkEval(String(false ? 0 : "a" in o), "true");
});

testCase(2, function () {
checkEval((0, eval)("try { eval(\"for (true ? 1 : '' in {}; false; ) ;\"); \"no throw\" }\n\t\t  catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval((0, eval)("try { eval(\"for ('' in {}; false; ) ;\"); \"no throw\" }\n\t\t  catch (e) { e.constructor.name }"), "SyntaxError");
});

;__ce.end(undefined);
