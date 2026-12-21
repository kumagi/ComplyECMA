/*---
description: go-quickjs TestForOfAsyncHead
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { eval(\"for (async of [1]) {}\"); \"ok\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
checkEval((0, eval)("var x, async = {}\n\t\t  try { eval(\"for ((async) of [1]) {}\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(2, function () {
checkEval((0, eval)("var x, async = {}\n\t\t  try { eval(\"for (async.x of [1]) {}\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(3, function () {
checkEval((0, eval)("var x, async = {}\n\t\t  try { eval(\"for (var async of [1]) {}\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(4, function () {
checkEval((0, eval)("var x, async = {}\n\t\t  try { eval(\"var async; for (async in {a: 1}) {}\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(5, function () {
checkEval((0, eval)("var x, async = {}\n\t\t  try { eval(\"for (x of [1]) {}\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

;__ce.end(undefined);
