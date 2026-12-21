/*---
description: go-quickjs TestForHeadLexicalScope
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { (function () { let x = 1; for (let x of [x]) {} })() }\n\t\t  catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(1, function () {
checkEval((0, eval)("try { (function () { let x = 1; for (const x of [x]) {} })() }\n\t\t  catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(2, function () {
checkEval((0, eval)("try { (function () { let x = 1; for (let x in {a: x}) {} })() }\n\t\t  catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(3, function () {
checkEval((function () { var x = 1; var out = []; for (var x of [x]) out.push(x)
		    return out.join() })(), "1");
});

testCase(4, function () {
var out = []; for (let x of [1, 2]) out.push(x); checkEval(out.join(), "1,2");
});

testCase(5, function () {
var out = []; for (const k in {a: 1, b: 2}) out.push(k); checkEval(out.join(), "a,b");
});

testCase(6, function () {
var out = []; for (let i of [1, 2]) out.push(() => i)
		  checkEval(out.map(f => f()).join(), "1,2");
});

;__ce.end(undefined);
