/*---
description: jint RegExpSplitFastPathTests::ScriptThatRunsBetweenTheStepsIsSeenWhereTheSpecificationSeesIt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((() => { try { /,/[Symbol.split]('a,b', Symbol()); return 'no throw'; } catch (e) { return e.constructor.name; } })(), "TypeError");
});

testCase(1, function () {
checkEval((() => { try { /,/[Symbol.split]('a,b', 1n); return 'no throw'; } catch (e) { return e.constructor.name; } })(), "TypeError");
});

;__ce.end(undefined);
