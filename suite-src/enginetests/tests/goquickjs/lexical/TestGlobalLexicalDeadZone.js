/*---
description: go-quickjs TestGlobalLexicalDeadZone
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { x } catch (e) { e.constructor.name } finally {} ; let x = 1"), "ReferenceError");
});

testCase(1, function () {
function f() { return x } 
		  var caught = ""
		  try { f() } catch (e) { caught = e.constructor.name }
		  let x = 1
		  checkEval(caught + "," + f(), "ReferenceError,1");
});

testCase(2, function () {
var caught = ""
		  try { typeof y } catch (e) { caught = e.constructor.name }
		  let y = 1
		  checkEval(caught, "ReferenceError");
});

testCase(3, function () {
checkEval(typeof notDeclaredAnywhere, "undefined");
});

;__ce.end(undefined);
